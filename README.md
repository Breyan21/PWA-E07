# PWA de Inspecciones de Laboratorio (PWA-E07) · CheckUp

Aplicación web progresiva (Next.js 14) para registrar inspecciones de mantenimiento en laboratorios de la Universidad Tecnológica de Tehuacán (UTT): captura sin conexión, cambio de estado sin duplicados al reconectar, fallbacks de cámara y geolocalización, y controles de seguridad y privacidad. Datos 100 % sintéticos.

**Release candidata actual:** `0.1.0-rc.1` · estado: aceptada con limitaciones · [manifiesto](docs/release-manifest.json) · [aceptación](docs/acceptance.md)

---

## Requisitos

- **Node.js** `^22.22.2 || ^24.15.0`, declarado en `engines` de `package.json` (rango que exige jsdom 30). CI usa Node 24.
- **npm** 10 o superior.
- Navegador para E2E: `npx playwright install --with-deps chromium`. En Windows local, Playwright usa Google Chrome (`channel: 'chrome'`).

## Instalación limpia

```bash
npm ci
```

Variante desatendida que usan los workflows de feedback: `npm ci --ignore-scripts --no-audit --no-fund`.

## Ejecución

```bash
npm run dev                                                          # desarrollo, http://localhost:3000 (sin Service Worker)
npm run build && npm run start -- --hostname 127.0.0.1 --port 3000   # producción, con Service Worker
```

Ruta principal de operación: `/inspecciones`. Procedimientos de operación, diagnóstico y rollback en el [runbook](docs/runbook.md).

## Verificación

```bash
make verify            # equivalente exacto: npm run verify:all
```

Ejecuta en secuencia y se detiene en la primera falla: `lint` → `typecheck` → `build` → `test:coverage` → `test:legacy` (incluye `test:security`) → `test:e2e` → `scripts/verify.mjs`. El último paso escribe `reports/verification.json` con el SHA, la versión de Node, el estado de la release y los checks `structure`, `release-manifest`, `test` y `build`.

> En Windows con nvm-windows v2, `make` puede resolver primero el shim de nvm, que exige una versión instalada dentro de `engines.node`. Si `make verify` responde «is not installed or cannot be found», instala Node 24 con nvm o usa `npm run verify:all`.

### Pruebas por capa

| Capa | Comando | Qué ejecuta |
| :--- | :--- | :--- |
| Unitarias | `npm run test:unit` | `tests/unit/`: validación, idempotencia de la cola, controles de seguridad, lectura de almacenamiento e integridad del manifiesto. |
| Integración | `npm run test:integration` | `tests/integration/`: persistencia offline y no duplicación con destino simulado. |
| Cobertura | `npm run test:coverage` | Unitarias + integración con V8 sobre `src/lib` → `coverage/`. |
| E2E | `npm run test:e2e` | Playwright sobre `tests/e2e/` (arranca `next build` + `next start` en `127.0.0.1:3000`). |
| Seguridad | `npm run test:security` | `tests/security.spec.ts`: XSS, límites, PII, cabeceras, permisos, almacenamiento y `robots.txt`. |
| Históricas | `npm run test:legacy` | starter, rendering, sync, capabilities y seguridad. |
| Suite de evaluación | `npm test -- --run` | Modo que usan los workflows semanales; delega en `test:legacy`. |

### Suite E2E (`tests/e2e/`)

| Archivo | Responsable | Comportamiento crítico |
| :--- | :--- | :--- |
| `critical-flow.spec.ts` | Integrante 1 | Listado → detalle → registro → recarga; rechazo de títulos inválidos; fallo de escritura sin falso éxito. |
| `inspection-flow.spec.ts` | Integrante 2 | Guardado offline, recarga servida por el Service Worker, reconexión, fallo de cuota y reintento sin duplicados; lectura denegada que conserva el borrador. |
| `device-fallbacks.spec.ts` | Semana 8 | Captura completa con cámara y geolocalización denegadas. |
| `release-regression.spec.ts` | Integrante 3 | Datos locales ilegibles que no se sobrescriben; PII sintética rechazada en la UI. |

## Release candidata (Semana 13)

| Entregable | Contenido |
| :--- | :--- |
| [`docs/release-manifest.json`](docs/release-manifest.json) | Versión, base, runtime, comandos con resultado real, referencias, resultados y límites. Validado por `tests/unit/release-integrity.spec.ts` y `scripts/verify.mjs`. |
| [`docs/acceptance.md`](docs/acceptance.md) | Matriz FL-01…FL-09 y RC-01…RC-11 con prueba, resultado y estado; decisión Go con limitaciones. |
| [`docs/incident-drill.md`](docs/incident-drill.md) | Simulacro de corte de red y fallo de escritura (Integrante 2) y variante de datos ilegibles con defecto controlado (Integrante 3). |
| [`docs/runbook.md`](docs/runbook.md) | Preparación, diagnóstico, recuperación, datos ilegibles, verificación en Windows y rollback. |
| [`tests/e2e/`](tests/e2e/) | 9 pruebas en 4 archivos. |

### Evidencia de la verificación integrada

Corrida local del 29/11/2026 (Windows 11, Node 24.13.0, npm 11.6.2), base `631d30a`:

- `npm ci`: código 0.
- `npm run verify:all`: código 0. Lint y tipos sin errores; build aprobado; **40 pruebas Vitest** (líneas 47.92 %, ramas 42.97 % sobre `src/lib`); legacy y 7 bloques de seguridad en PASS; **9/9 E2E**; `reports/verification.json` con `status: pass`.
- **Defecto controlado:** con `readInspectionStorage()` devolviendo lista vacía ante JSON ilegible, la prueba unitaria y el E2E de regresión fallan con código 1; al restaurar el código pasan. Detalle en [incident-drill.md](docs/incident-drill.md#variante-de-integración-datos-locales-ilegibles-integrante-3).
- **CI:** `.github/workflows/academic-evaluation.yml` instala, ejecuta lint, tipos, build, cobertura, E2E y `npm run verify`, y publica `coverage/`, `test-results/`, `playwright-report/` y `reports/` como artefactos aunque falle una etapa. `week-13-w13-integrated-release.yml` da el feedback de la actividad.

### Checks públicos

`bash public-tests/check.sh` comprueba que existan los artefactos. Su escaneo de secretos requiere ripgrep (`rg`): sin él, `! rg ...` niega el código 127 y el script imprime `PUBLIC_OK` sin haber escaneado. Equivalente con git: `git grep -n -i -E '(api[_-]?key|secret|password|token)' -- . ':!public-tests/check.sh'`.

---

## Arquitectura de Seguridad y Privacidad (Semana 9)

En cumplimiento de los objetivos de la Semana 9 y el marco de la **Ley General de Protección de Datos Personales en Posesión de Sujetos Obligados (LGPDPPSO)** para la UTT:

1. **Cabeceras HTTP de seguridad (`next.config.mjs` / `src/lib/security/headers.ts`):**
   - `Content-Security-Policy`: directivas base restrictivas (`default-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `upgrade-insecure-requests`), permitiendo `'unsafe-inline'` para compatibilidad de estilos y scripts en Next.js.
   - `X-Frame-Options`: `DENY` para neutralizar ataques de clickjacking.
   - `X-Content-Type-Options`: `nosniff` contra ataques de confusión de tipos MIME.
   - `Referrer-Policy`: `strict-origin-when-cross-origin`.
   - `Permissions-Policy`: restringe `camera=(self)`, `geolocation=(self)` y bloquea `microphone=()`, `payment=()`, `usb=()`.
   - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload` (HSTS).

2. **Saneamiento y validación estricta (`src/lib/security/validator.ts` y `sanitizer.ts`):**
   - Límites cuantitativos: longitud de título entre 3 y 120 caracteres.
   - Neutralización anti-XSS: supresión de etiquetas `<script>`, `<iframe>`, `<style>`, `<object>`, pseudoprotocolos `javascript:` y escape de entidades HTML.
   - Detección preventiva de PII: expresiones regulares para detectar CURP, RFC, correos electrónicos y números telefónicos mexicanos, bloqueando el guardado de datos personales.

3. **Almacenamiento seguro y derechos ARCO (`src/lib/security/storage-guard.ts`):**
   - Cuota cuantitativa: límite de 100 registros (`MAX_STORED_INSPECTIONS`) y máximo 512 KB para evitar denegación de servicio local (DoS).
   - Deserializador seguro: reviver JSON que neutraliza vectores de *Prototype Pollution* suprimiendo llaves `__proto__`, `constructor` y `prototype`.
   - Derecho de supresión: función `purgeLocalInspections()` y botón en interfaz para eliminar registros locales de forma verificable.

4. **Desaliento de indexación (`public/robots.txt`):**
   - Directiva `Disallow: /inspecciones` para comunicar a rastreadores cooperativos la preferencia de no indexar las vistas de captura y listado operativo.

---

## Matriz Amenaza → Control → Prueba

| Amenaza (STRIDE) | Activo | Control implementado | Prueba / Evidencia verificable |
| :--- | :--- | :--- | :--- |
| **STR-T1 (Tampering)** | Integridad de inspecciones locales | Validación de esquema, límites de 3 a 120 caracteres y sanitización anti-XSS (`validator.ts`, `sanitizer.ts`). | `tests/security.spec.ts` (bloques 1 y 2) y `tests/unit/security-controls.spec.ts`. |
| **STR-T2 (Tampering)** | Recursos de la PWA | Cabeceras de seguridad y CSP con orígenes base en `next.config.mjs`. | `tests/security.spec.ts` (bloque 4). |
| **STR-I1 (Information Disclosure)** | Datos personales / PII | Detección preventiva de CURP, RFC, email y teléfono; datos exclusivamente sintéticos y botón de purga local (LGPDPPSO). | `tests/security.spec.ts` (bloques 3 y 6) e inventario en `docs/privacy-data-inventory.md`. |
| **STR-I2 (Information Disclosure)** | Rutas operativas | Exclusión en `public/robots.txt` (`Disallow: /inspecciones`). | `tests/security.spec.ts` (bloque 7). |
| **STR-D1 (Denial of Service)** | Cuota de almacenamiento | Cuota máxima de 100 registros, cota de 512 KB y reviver contra prototype pollution (`storage-guard.ts`). | `tests/security.spec.ts` (bloque 6). |
| **STR-E2 (Elevation of Privilege)** | Permisos de hardware | `Permissions-Policy` (`camera=(self)`, `geolocation=(self)`), solicitud just-in-time y liberación inmediata de pistas de cámara. | `tests/security.spec.ts` (bloques 4 y 5) y `tests/capabilities.spec.ts`. |

---

## Supuestos y límites técnicos

- **Controles en cliente:** Los controles de sanitización, cuotas locales y detección de PII operan actualmente en el navegador. En una versión con servidor de backend, estos controles deben replicarse obligatoriamente del lado servidor para evitar elusión por peticiones HTTP directas.
- **Sin backend de inspecciones:** La aplicación no cuenta actualmente con API REST remota ni base de datos centralizada de inspecciones.
- **Sin auditoría durable institucional:** La fecha de creación (`createdAt`) proviene del dispositivo cliente y no constituye una bitácora forense autoritativa.
- **Datos 100 % sintéticos:** Queda estrictamente prohibido introducir datos personales reales de estudiantes, docentes o personal en el prototipo.
- **Alcance de robots.txt:** Comunica preferencias a motores de búsqueda cooperativos; no constituye un mecanismo de control de acceso ni autenticación de red.
- **Estado `synced` local:** «Sincronizar pendientes» cambia `syncStatus` en `localStorage`; no hay servidor receptor de inspecciones.
- **Recarga sin red:** `/inspecciones` no está precacheada; al recargar sin conexión el Service Worker sirve la página de respaldo y los registros siguen en el almacenamiento del mismo origen.
- **Registros inválidos individuales:** al leer, se descartan los registros que no superan la validación; la siguiente escritura ya no los incluye.
- **Dependencias:** `npm audit` reporta 11 vulnerabilidades en dependencias; no se actualizaron dentro de esta release.

---

## Documentación

- Requisitos y decisiones: [`docs/requirements.md`](docs/requirements.md), [`docs/decision-record.md`](docs/decision-record.md), [`docs/rendering-decision.md`](docs/rendering-decision.md)
- Offline y sincronización: [`docs/cache-strategy.md`](docs/cache-strategy.md), [`docs/sync-policy.md`](docs/sync-policy.md)
- Capacidades de dispositivo: [`docs/capabilities.md`](docs/capabilities.md)
- Estrategia de pruebas: [`docs/test-strategy.md`](docs/test-strategy.md)
- Seguridad y privacidad: [`docs/threat-model.md`](docs/threat-model.md), [`docs/privacy-data-inventory.md`](docs/privacy-data-inventory.md)
- Release: [`docs/release-manifest.json`](docs/release-manifest.json), [`docs/acceptance.md`](docs/acceptance.md), [`docs/incident-drill.md`](docs/incident-drill.md), [`docs/runbook.md`](docs/runbook.md)
- Evidencia individual del equipo: [`evidence/individual.md`](evidence/individual.md)
