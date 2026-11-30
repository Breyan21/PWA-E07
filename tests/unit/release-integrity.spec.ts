import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  INSPECTIONS_STORAGE_KEY,
  MAX_STORED_INSPECTIONS,
  readInspectionStorage,
  readSecureInspections,
  writeSecureInspections,
  type StoredRecord
} from '@/lib/security';

const root = resolve(__dirname, '..', '..');

const validRecord = (suffix: string, syncStatus: StoredRecord['syncStatus'] = 'pending'): StoredRecord => ({
  id: `inspection-rc-${suffix}`,
  title: `Revisión sintética ${suffix}`,
  status: 'attention',
  syncStatus,
  createdAt: '2026-11-29T10:00:00.000Z'
});

/**
 * Regresión del simulacro de incidente (docs/incident-drill.md): una lectura
 * fallida o ilegible no debe confundirse con un almacenamiento vacío, porque la
 * siguiente escritura sustituiría las inspecciones existentes.
 */
describe('release rc.1 · lectura de almacenamiento local', () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => window.localStorage.clear());

  it('distingue la ausencia de datos (lista vacía válida)', () => {
    expect(readInspectionStorage()).toEqual({ success: true, records: [] });
  });

  it('reporta fallo, no lista vacía, cuando el JSON está truncado', () => {
    window.localStorage.setItem(INSPECTIONS_STORAGE_KEY, '[{"id":"inspection-rc-01","title":"Revis');
    const result = readInspectionStorage();
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error).toMatch(/No fue posible leer/);
  });

  it('reporta fallo cuando el contenido no es un arreglo de inspecciones', () => {
    window.localStorage.setItem(INSPECTIONS_STORAGE_KEY, '{"inspections":[]}');
    const result = readInspectionStorage();
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error).toMatch(/formato/);
  });

  it('el wrapper heredado no lanza ante datos corruptos', () => {
    window.localStorage.setItem(INSPECTIONS_STORAGE_KEY, 'no-es-json');
    expect(readSecureInspections()).toEqual([]);
  });

  it('descarta solo los registros manipulados y conserva los válidos', () => {
    // JSON escrito a mano: incluye "__proto__" como clave propia, como lo haría un atacante.
    const tampered = JSON.stringify({ ...validRecord('02'), status: 'deleted' }).replace('{', '{"__proto__":{"admin":true},');
    window.localStorage.setItem(
      INSPECTIONS_STORAGE_KEY,
      `[${JSON.stringify(validRecord('01'))},${tampered},{"title":"<script>x</script>"}]`
    );
    const result = readInspectionStorage();
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.records.map((r) => r.id)).toEqual(['inspection-rc-01']);
      expect(Object.prototype).not.toHaveProperty('admin');
    }
  });

  it('conserva id, título y fecha en un ciclo escritura → lectura', () => {
    const records = [validRecord('01'), validRecord('02', 'synced')];
    expect(writeSecureInspections(records)).toEqual({ success: true, count: 2 });
    const result = readInspectionStorage();
    expect(result).toEqual({ success: true, records });
  });

  it('acota la escritura al máximo de registros locales', () => {
    const many = Array.from({ length: MAX_STORED_INSPECTIONS + 5 }, (_, i) => validRecord(String(i).padStart(4, '0')));
    expect(writeSecureInspections(many).count).toBe(MAX_STORED_INSPECTIONS);
  });
});

/**
 * Integridad del manifiesto de la release candidata: lo declarado debe existir y
 * coincidir con el paquete; no se aceptan rutas inventadas ni claves sensibles.
 */
describe('release rc.1 · docs/release-manifest.json', () => {
  const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));
  const raw = readFileSync(resolve(root, 'docs/release-manifest.json'), 'utf8');
  const manifest = JSON.parse(raw);

  it('coincide con la versión y el runtime declarados en package.json', () => {
    expect(manifest.packageVersion).toBe(pkg.version);
    expect(manifest.candidateVersion).toMatch(new RegExp(`^${pkg.version.replace(/\./g, '\\.')}-rc\\.\\d+$`));
    expect(manifest.runtimeRequirements.packageEngineConstraint).toBe(pkg.engines.node);
  });

  it('todas las rutas referenciadas existen en el repositorio', () => {
    const paths: string[] = Object.values(manifest.references);
    expect(paths.length).toBeGreaterThan(0);
    const missing = paths.filter((p) => !existsSync(resolve(root, p)));
    expect(missing).toEqual([]);
  });

  it('declara instalación limpia y verificación global como comandos verificados con resultado', () => {
    expect(manifest.commands.install.command).toBe('npm ci');
    expect(manifest.commands.verify.command).toBe('make verify');
    for (const [name, entry] of Object.entries<{ verified: boolean; result?: string }>(manifest.commands)) {
      if (entry.verified) expect(entry.result, `comando ${name} sin resultado`).toBeTruthy();
    }
    expect(manifest.commands.install.verified).toBe(true);
    expect(manifest.commands.verify.verified).toBe(true);
  });

  it('cada script npm citado existe en package.json', () => {
    const commands = Object.values<{ command: string }>(manifest.commands).map((c) => c.command);
    const scripts = commands.flatMap((c) => Array.from(c.matchAll(/npm run ([\w:-]+)/g), (m) => m[1]));
    expect(scripts.filter((s) => !(s in pkg.scripts))).toEqual([]);
  });

  it('no contiene claves ni valores con apariencia de credencial', () => {
    expect(raw).not.toMatch(/(api[_-]?key|password|bearer\s|ghp_|sk-[a-z0-9])/i);
  });
});
