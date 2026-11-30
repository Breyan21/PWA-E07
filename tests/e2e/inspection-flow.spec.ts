import { expect, test, type Page } from '@playwright/test';
import { INSPECTIONS_STORAGE_KEY, type StoredRecord } from '../../src/lib/security/storage-guard';

function readStoredInspections(page: Page): Promise<StoredRecord[]> {
  return page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '[]'), INSPECTIONS_STORAGE_KEY);
}

test.describe('resiliencia de inspecciones locales', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inspecciones');
    await expect(page.getByRole('textbox', { name: 'Título de la inspección' })).toBeVisible();
  });

  test('conserva una inspección al perder la red y recupera su estado sin duplicados', async ({ context, page }) => {
    const title = 'Revisión sintética sin conexión';
    const message = page.getByTestId('workflow-message');
    const pending = page.getByTestId('pending-inspection-count');
    const synced = page.getByTestId('synced-inspection-count');
    const list = page.getByTestId('local-inspection-list').getByRole('listitem');
    const retry = page.getByRole('button', { name: 'Sincronizar pendientes' });

    await test.step('Activar el Service Worker y abrir el formulario bajo su control', async () => {
      await expect.poll(() => page.evaluate(async () => {
        const registration = await navigator.serviceWorker.getRegistration();
        return registration?.active?.state;
      })).toBe('activated');
      await page.reload();
      expect(await page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
      await page.getByRole('textbox', { name: 'Título de la inspección' }).fill(title);
      await page.getByRole('combobox', { name: 'Estado', exact: true }).selectOption('attention');
    });

    const storedBefore = await test.step('Interrumpir la red, guardar y comprobar el rechazo del cambio de estado', async () => {
      await context.setOffline(true);
      await expect(page.getByTestId('connection-status')).toHaveText('Estado de red: sin conexión.');
      await page.getByRole('button', { name: 'Guardar inspección' }).click();
      await expect(message).toContainText('guardada localmente y pendiente');
      await expect(pending).toHaveText('Pendientes: 1');
      await expect(synced).toHaveText('Sincronizadas: 0');
      await expect(list).toHaveText(`${title} — pendiente local`);

      const records = await readStoredInspections(page);
      expect(records).toMatchObject([{ title, status: 'attention', syncStatus: 'pending' }]);
      await retry.click();
      await expect(message).toContainText('La sincronización requiere conexión');
      expect(await readStoredInspections(page)).toEqual(records);
      return records;
    });

    await test.step('Recargar sin red y verificar la pantalla de respaldo y los datos del origen', async () => {
      const response = await page.reload({ waitUntil: 'domcontentloaded' });
      expect(response?.fromServiceWorker()).toBe(true);
      await expect(page.getByRole('heading', { name: 'Sin conexión a Internet' })).toBeVisible();
      expect(await readStoredInspections(page)).toEqual(storedBefore);
    });

    await test.step('Reconectar y comprobar que un fallo de escritura conserva el registro pendiente', async () => {
      await context.setOffline(false);
      await page.getByRole('button', { name: 'Reintentar conexión' }).click();
      await expect(page.getByTestId('connection-status')).toHaveText('Estado de red: con conexión.');
      await expect(list).toHaveText(`${title} — pendiente local`);

      await page.evaluate((inspectionKey) => {
        const setItem = Storage.prototype.setItem;
        Storage.prototype.setItem = function (key, value) {
          if (key === inspectionKey) {
            Storage.prototype.setItem = setItem;
            throw new DOMException('Fallo de escritura simulado', 'QuotaExceededError');
          }
          setItem.call(this, key, value);
        };
      }, INSPECTIONS_STORAGE_KEY);
      await retry.click();
      await expect(page.getByTestId('security-error')).toContainText('Error de cuota o permiso');
      await expect(message).toHaveText('No fue posible actualizar los registros locales.');
      await expect(pending).toHaveText('Pendientes: 1');
      await expect(synced).toHaveText('Sincronizadas: 0');
      expect(await readStoredInspections(page)).toEqual(storedBefore);
    });

    await test.step('Reintentar, comprobar la identidad del registro y recargar', async () => {
      await retry.click();
      await expect(message).toContainText('Sincronización completada: 1 inspección');
      await expect(page.getByTestId('security-error')).toHaveCount(0);
      await expect(pending).toHaveText('Pendientes: 0');
      await expect(synced).toHaveText('Sincronizadas: 1');

      const recovered = storedBefore.map((record) => ({ ...record, syncStatus: 'synced' }));
      expect(await readStoredInspections(page)).toEqual(recovered);
      await retry.click();
      await expect(message).toHaveText('No hay inspecciones pendientes de sincronización.');
      await page.reload();
      await expect(list).toHaveText(`${title} — sincronizada`);
      expect(await readStoredInspections(page)).toEqual(recovered);
    });
  });

  test('conserva los datos guardados y el borrador cuando el almacenamiento no se puede leer', async ({ page }) => {
    const titleInput = page.getByRole('textbox', { name: 'Título de la inspección' });
    const save = page.getByRole('button', { name: 'Guardar inspección' });
    const firstTitle = 'Revisión sintética existente';
    const draft = 'Revisión sintética con almacenamiento recuperado';

    await titleInput.fill(firstTitle);
    await save.click();
    await expect(page.getByTestId('local-inspection-list')).toContainText(firstTitle);
    const existing = await readStoredInspections(page);
    expect(existing).toMatchObject([{ title: firstTitle }]);

    await page.addInitScript(() => {
      const descriptor = Object.getOwnPropertyDescriptor(window, 'localStorage')!;
      window.addEventListener('restaurar-almacenamiento-de-prueba', () => {
        Object.defineProperty(window, 'localStorage', descriptor);
      }, { once: true });
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() {
          throw new DOMException('Acceso local denegado en la prueba', 'SecurityError');
        }
      });
    });
    await page.reload();
    await expect(page.getByTestId('security-error')).toContainText('No fue posible leer los registros locales');

    await titleInput.fill(draft);
    await save.click();
    await expect(page.getByTestId('security-error')).toContainText('No fue posible leer los registros locales');
    await expect(titleInput).toHaveValue(draft);
    await expect(page.getByTestId('workflow-message')).toBeEmpty();

    await page.evaluate(() => window.dispatchEvent(new Event('restaurar-almacenamiento-de-prueba')));
    expect(await readStoredInspections(page)).toEqual(existing);
    await save.click();
    await expect(page.getByTestId('local-inspection-list').getByRole('listitem')).toHaveText([
      `${firstTitle} — sincronizada`,
      `${draft} — sincronizada`
    ]);
    expect(await readStoredInspections(page)).toMatchObject([...existing, { title: draft, syncStatus: 'synced' }]);
    await expect(page.getByTestId('security-error')).toHaveCount(0);
  });
});
