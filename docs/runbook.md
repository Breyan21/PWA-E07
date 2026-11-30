# Runbook de CheckUp · Resiliencia y operación

## Preparar el entorno

- Usa Node.js 24.15 o posterior dentro de la serie 24, npm y un navegador compatible. En Windows, la configuración local de Playwright usa Google Chrome. En CI, usa el Chromium de Playwright.
- Usa un perfil de navegador de pruebas con datos sintéticos. Mantén el mismo origen y perfil durante el ejercicio. Cambiar de host, puerto o perfil abre otro almacenamiento local.
- Para observar el Service Worker, ejecuta la compilación de producción. El modo `npm run dev` lo omite por defecto.

```bash
npm ci
npm run build
npm run start -- --hostname 127.0.0.1 --port 3000
```

Abre `http://127.0.0.1:3000/inspecciones`. En las herramientas del navegador, abre **Application → Service Workers** y espera a que `/sw.js` esté activado. Recarga una vez con conexión para que la pestaña quede bajo su control. Puedes confirmar el control con `Boolean(navigator.serviceWorker.controller)` en la consola.

## Diagnóstico y recuperación

| Señal | Diagnóstico | Acción |
| --- | --- | --- |
| El formulario muestra `Estado de red: sin conexión`. | El navegador informa que perdió la red. El formulario abierto puede guardar registros localmente. | Completa el título sintético, guarda y comprueba que el registro aparece como pendiente. Mantén la pestaña abierta si necesitas capturar otra inspección durante el corte. |
| Una recarga muestra `Sin conexión a Internet`. | El Service Worker sirvió la página de respaldo porque el documento de `/inspecciones` queda fuera de la precaché. La caché de navegación y los registros son mecanismos independientes. | Restablece la conexión y pulsa **Reintentar conexión**. Comprueba que la lista y el conteo de pendientes se recuperen en el mismo origen. |
| Aparece `No fue posible leer los registros locales` o un error de formato. | El navegador denegó el acceso o la aplicación encontró datos ilegibles. La captura y el cambio de estado requieren una lectura válida. | Conserva la pestaña abierta para retener el borrador, revisa si el perfil permite almacenamiento para ese origen y reintenta la acción después de corregir el acceso. Si persiste, conserva el perfil y documenta el mensaje y el escenario para diagnóstico. |
| Aparece un error de cuota o permiso al guardar o al actualizar pendientes. | El navegador rechazó la escritura. El borrador de captura o el estado pendiente se conservan. | Corrige el acceso o la disponibilidad de almacenamiento, luego vuelve a pulsar **Guardar inspección** o **Sincronizar pendientes**, según la operación fallida. |
| Aparece `Se alcanzó el máximo de inspecciones locales permitido`. | El navegador ya tiene 100 registros y se rechazó la operación antes de escribir. | Conserva los registros mientras se revisa el caso. Para reiniciar un ejercicio, abre un contexto de pruebas nuevo. La acción **Limpiar datos locales** elimina todas las inspecciones del origen y se reserva para eliminar deliberadamente datos sintéticos descartables. |

## Comprobar la recuperación

1. Con conexión, vuelve a `/inspecciones` y comprueba el título, el estado de la inspección y el contador de pendientes.
2. Pulsa **Sincronizar pendientes**. Debe disminuir el contador de pendientes y aumentar el de sincronizadas en el mismo navegador.
3. Vuelve a pulsar el botón. Debe aparecer `No hay inspecciones pendientes de sincronización.` La lista mantiene una sola entrada por registro recuperado.
4. Recarga y confirma que se mantiene el resultado. En el perfil sintético, puedes comparar `id`, `title`, `status`, `createdAt` y `syncStatus` de la clave `checkup:offline-inspections` en **Application → Local Storage**.

Para automatizar la comprobación, detén el servidor manual y ejecuta el siguiente comando desde la raíz. Playwright arranca la compilación de producción, crea un contexto nuevo para cada prueba y deja un reporte HTML en `playwright-report/index.html` con la configuración predeterminada.

```bash
npm run test:e2e -- tests/e2e/inspection-flow.spec.ts
```

Para ejecutar la verificación del equipo, usa `make verify` o su equivalente exacto `npm run verify:all`. Conserva el resultado de cada comando y el SHA evaluado. [Simulacro y resultados](incident-drill.md)

## Límites operativos

La acción de sincronizar modifica `syncStatus` en el `localStorage` del navegador. La aplicación carece de un servidor receptor de inspecciones. El borrador se conserva en la pestaña mientras el usuario reintenta la captura. Los registros ya guardados sobreviven a la recarga en ese origen, sujetos a que el navegador conserve el almacenamiento. Eliminar datos del sitio elimina también esas inspecciones.

## Datos locales ilegibles

Señal: al abrir `/inspecciones` aparece `No fue posible leer los registros locales` aunque el navegador permite almacenamiento. La aplicación no escribe sobre el contenido; el borrador permanece en la pestaña.

1. No pulses **Limpiar datos locales** todavía: borraría el contenido que se va a diagnosticar.
2. En la consola del mismo origen, respalda el texto crudo en un archivo local:

   ```js
   const raw = localStorage.getItem('checkup:offline-inspections');
   const a = Object.assign(document.createElement('a'), {
     href: URL.createObjectURL(new Blob([raw ?? ''], { type: 'text/plain' })),
     download: 'checkup-respaldo.txt'
   });
   a.click();
   ```

3. Revisa el respaldo. Si las inspecciones son recuperables, corrige el JSON y vuelve a escribirlo con `localStorage.setItem('checkup:offline-inspections', textoCorregido)`; recarga y confirma la lista.
4. Si no son recuperables y son datos sintéticos descartables, usa **Limpiar datos locales** y documenta el caso.

## Verificación local en Windows con nvm-windows

Si `make verify` termina con `Node.js v^22.22.2 || ^24.15.0 is not installed or cannot be found`, `make` está resolviendo el shim de nvm-windows v2, que exige una versión instalada dentro de `engines.node`. Opciones: `nvm install 24` (instala la versión más reciente de la serie 24) o ejecutar el equivalente exacto `npm run verify:all`.

## Rollback de la release candidata

La release candidata no tiene despliegue remoto: el rollback consiste en volver al commit anterior y reconstruir.

```bash
git switch --detach 631d30afe5244112a1c6a7a4be7926f1eefafa4d   # base previa a la integración
npm ci && npm run build && npm run start -- --hostname 127.0.0.1 --port 3000
```

Después del rollback, actualiza el Service Worker desde **Application → Service Workers → Update** para no servir recursos de la versión retirada. Los datos de `localStorage` no cambian con el rollback.
