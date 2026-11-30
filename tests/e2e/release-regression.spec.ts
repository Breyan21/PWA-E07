import { expect, test } from '@playwright/test';

const STORAGE_KEY = 'checkup:offline-inspections';

/**
 * Regresiones transversales de la release candidata (Integrante 3).
 * Complementan critical-flow.spec.ts e inspection-flow.spec.ts con dos riesgos
 * que no cubrían: datos locales ilegibles (no solo acceso denegado) y PII en la UI.
 */
test.describe('release rc.1 · regresiones transversales', () => {
  test.beforeEach(async ({ context, page }) => {
    await context.clearCookies();
    await context.clearPermissions();
    await page.goto('/inspecciones');
    await page.evaluate((key) => window.localStorage.removeItem(key), STORAGE_KEY);
    await page.reload();
    await expect(page.locator('#inspection-title')).toBeVisible();
  });

  test('no sobrescribe datos locales ilegibles al guardar una inspección nueva', async ({ page }) => {
    // Payload truncado: simula una escritura interrumpida o una edición manual.
    const corrupted = '[{"id":"inspection-rc-legacy","title":"Revisión sintética previa","status":"ok"';
    await page.evaluate(([key, value]) => window.localStorage.setItem(key, value), [STORAGE_KEY, corrupted]);
    await page.reload();

    await expect(page.getByTestId('security-error')).toContainText('No fue posible leer los registros locales');
    await expect(page.getByTestId('local-inspection-list').getByRole('listitem')).toHaveCount(0);

    await page.locator('#inspection-title').fill('Inspección sintética posterior al incidente');
    await page.getByRole('button', { name: 'Guardar inspección' }).click();

    // La aplicación debe negarse a escribir y conservar el borrador.
    await expect(page.getByTestId('security-error')).toContainText('No fue posible leer los registros locales');
    await expect(page.getByTestId('workflow-message')).not.toContainText('sincronizada correctamente');
    await expect(page.locator('#inspection-title')).toHaveValue('Inspección sintética posterior al incidente');

    // El contenido original queda intacto para su diagnóstico (runbook).
    const stored = await page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY);
    expect(stored).toBe(corrupted);
  });

  test('rechaza un título con un identificador personal y no lo persiste', async ({ page }) => {
    // CURP con formato válido pero inventada (dato sintético).
    await page.locator('#inspection-title').fill('Revisión de XAXX010101HPLRRS09 en laboratorio');
    await page.getByRole('button', { name: 'Guardar inspección' }).click();

    await expect(page.getByTestId('security-error')).toContainText('Se detectaron datos personales');
    await expect(page.getByTestId('local-inspection-list').getByRole('listitem')).toHaveCount(0);
    const stored = await page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY);
    expect(stored === null || JSON.parse(stored).length === 0).toBe(true);
  });
});
