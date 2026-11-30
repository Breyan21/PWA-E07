import { expect, test } from '@playwright/test';

const STORAGE_KEY = 'checkup:offline-inspections';

test.describe('flujo crítico de inspecciones', () => {
  test.beforeEach(async ({ context, page }) => {
    await context.clearCookies();
    await context.clearPermissions();
    await page.goto('/inspecciones');
    await expect(page.locator('#inspection-title')).toBeVisible();
  });

  test('consulta el listado sintético y abre el detalle seleccionado', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Listado de inspecciones' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Laboratorio de Redes/ })).toBeVisible();

    await page.getByRole('link', { name: /Laboratorio de Redes/ }).click();

    await expect(page).toHaveURL(/\/inspecciones\/inspection-001$/);
    await expect(page.getByRole('heading', { name: 'Laboratorio de Redes' })).toBeVisible();
    await expect(page.getByText('ID: inspection-001')).toBeVisible();
  });

  test('registra una inspección válida y conserva el resultado al recargar', async ({ page }) => {
    const title = 'Revisión sintética flujo Semana 13';

    await page.locator('#inspection-title').fill(title);
    await page.locator('#inspection-status').selectOption('attention');
    await page.getByRole('button', { name: 'Guardar inspección' }).click();

    await expect(page.getByTestId('workflow-message')).toContainText('Inspección sincronizada correctamente');
    await expect(page.getByTestId('local-inspection-list')).toContainText(title);
    await expect(page.getByTestId('security-error')).toHaveCount(0);

    const storedBeforeReload = await page.evaluate(({ key, expectedTitle }) => {
      const records = JSON.parse(window.localStorage.getItem(key) ?? '[]');
      return records.find((record: { title?: string }) => record.title === expectedTitle);
    }, { key: STORAGE_KEY, expectedTitle: title });
    expect(storedBeforeReload).toMatchObject({ title, status: 'attention', syncStatus: 'synced' });

    await page.reload();
    await expect(page.getByTestId('local-inspection-list')).toContainText(title);
    await expect(page.getByTestId('synced-inspection-count')).toContainText('1');
  });

  test('rechaza títulos vacíos o demasiado cortos sin crear registros', async ({ page }) => {
    const saveButton = page.getByRole('button', { name: 'Guardar inspección' });

    await page.locator('#inspection-title').fill('   ');
    await saveButton.click();
    await expect(page.getByTestId('security-error')).toContainText('al menos 3 caracteres');
    await expect(page.getByTestId('local-inspection-list').locator('li')).toHaveCount(0);

    await page.locator('#inspection-title').fill('xy');
    await saveButton.click();
    await expect(page.getByTestId('security-error')).toContainText('al menos 3 caracteres');
    await expect(page.getByTestId('local-inspection-list').locator('li')).toHaveCount(0);

    const storedRecords = await page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY);
    expect(storedRecords).toBeNull();
  });

  test('no muestra éxito ni agrega el registro si falla la escritura local', async ({ page }) => {
    await page.evaluate((key) => {
      const originalSetItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (storageKey, value) {
        if (storageKey === key) {
          throw new DOMException('Quota exceeded', 'QuotaExceededError');
        }
        originalSetItem.call(this, storageKey, value);
      };
    }, STORAGE_KEY);

    await page.locator('#inspection-title').fill('Registro sintético con cuota fallida');
    await page.getByRole('button', { name: 'Guardar inspección' }).click();

    await expect(page.getByTestId('security-error')).toContainText('Error de cuota o permiso');
    await expect(page.getByTestId('local-inspection-list').locator('li')).toHaveCount(0);
    await expect(page.getByTestId('workflow-message')).not.toContainText('Inspección sincronizada correctamente');

    const storedRecords = await page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY);
    expect(storedRecords).toBeNull();
  });
});
