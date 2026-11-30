# Simulacro de incidente · CheckUp

## Escenario y precondiciones

Una persona pierde la conexión con el formulario de inspecciones abierto. Guarda una inspección sintética, recarga durante el corte y, al volver la red, encuentra un fallo temporal de escritura en su primer intento de actualizar el estado local. El simulacro comprueba la pérdida temporal de acceso al formulario, la conservación de la inspección y el resultado del reintento.

La prueba arranca la compilación de producción en `http://127.0.0.1:3000`, usa un contexto limpio de Playwright, espera la activación del Service Worker y recarga con red para comprobar que controla `/inspecciones`. El registro usa el título `Revisión sintética sin conexión` y el estado `Requiere atención`. [Prueba E2E](../tests/e2e/inspection-flow.spec.ts)

## Procedimiento y criterio de recuperación

| Paso | Acción del simulacro | Resultado esperado |
| --- | --- | --- |
| 1 | Desconectar el contexto de Chromium antes de guardar. | La UI detecta la desconexión. El registro aparece como pendiente y el almacenamiento contiene una entrada con `status: attention` y `syncStatus: pending`. |
| 2 | Pulsar **Sincronizar pendientes** durante el corte. | La UI solicita restablecer la red. El contenido persistido conserva la misma entrada pendiente. |
| 3 | Recargar `/inspecciones` durante el corte. | El Service Worker sirve `Sin conexión a Internet`. La entrada original permanece íntegra en el almacenamiento del mismo origen. |
| 4 | Restablecer la red, pulsar **Reintentar conexión** e inducir un único `QuotaExceededError` al escribir la clave de inspecciones. | El formulario vuelve con una pendiente. El intento fallido informa el error y conserva el registro y ambos contadores. |
| 5 | Reintentar el cambio de estado, repetir la acción y recargar con red. | La lista contiene una sola inspección. Se conserva el mismo ID, título, fecha y estado de inspección. El único cambio persistido es `syncStatus: synced` y el segundo intento informa que ya no hay pendientes. |

La prueba complementaria simula que el navegador deniega la lectura de `localStorage` al recargar con una inspección ya guardada. Mientras el acceso está bloqueado, la UI debe avisar del fallo y retener un borrador nuevo. Al restaurar el acceso y pulsar **Guardar inspección** otra vez, deben coexistir la inspección original y el nuevo registro.

## Impacto, diagnóstico y recuperación

- **Navegación.** El formulario abierto guarda sin red. Una recarga offline de `/inspecciones` muestra la página de respaldo porque esa ruta queda fuera de la precaché. El ingreso de nuevas inspecciones se reanuda al volver al formulario con conexión.
- **Escritura.** El fallo simulado ocurre al persistir el cambio de `pending` a `synced`. La lista y los contadores siguen reflejando el dato persistido. Un nuevo intento, con el almacenamiento disponible, completa el cambio.
- **Lectura.** La rama base accedía al descriptor `window.localStorage` antes del bloque que manejaba errores. Ahora la aplicación distingue el almacenamiento vacío de una lectura fallida y vuelve a consultar los registros antes de agregar uno o cambiar su estado. Así evita tratar un error como una lista vacía y conserva el borrador para el reintento.
- **Alcance de la recuperación.** `synced` representa un estado persistido en el navegador. CheckUp carece de un servidor receptor de inspecciones. La página de respaldo permite reintentar la navegación y el formulario se recupera al volver la red. [Runbook](runbook.md)

## Resultados observados

El simulacro se ejecutó el 29 de noviembre de 2026 en Windows con Node.js `24.18.0` y Playwright `1.64.1`. La rama base es `5820150164d070f29e162d733e39bddc988e54ca`.

| Ejecución | Resultado |
| --- | --- |
| Pruebas nuevas sobre el código de la rama base, con Chrome local | Una prueba pasó y una falló, código de salida `1`. Al denegar el acceso al almacenamiento, faltó el aviso visible esperado. |
| Pruebas sobre los cambios de resiliencia, con `CI=1` y el Chromium de Playwright | Cuatro ejecuciones pasaron, código de salida `0`. Se ejecutaron los dos casos dos veces, con los reintentos automáticos desactivados. |

En el simulacro de red, la recarga offline vino del Service Worker y conservó el registro original. Con red, el fallo de escritura mantuvo `Pendientes: 1` y `Sincronizadas: 0`. Después del reintento, los contadores quedaron en `0` y `1`. La comparación de registros antes y después, incluida una recarga online, confirmó que solo cambió `syncStatus`. En el caso de lectura denegada, se mostró el aviso, se conservó el borrador y el reintento dejó las dos inspecciones en el almacenamiento.

```bash
npm run test:e2e -- tests/e2e/inspection-flow.spec.ts --repeat-each 2 --retries 0 --output test-results/w13-resilience
```

La ejecución usó `PLAYWRIGHT_HTML_OUTPUT_DIR=playwright-report/w13-resilience`. Los reportes son artefactos locales de la prueba. [Reporte sobre la base](../playwright-report/w13-baseline/index.html) · [Reporte de resiliencia](../playwright-report/w13-resilience/index.html)

## Cierre de la release

El resultado respaldado para aceptación es la conservación de las inspecciones del mismo origen y la recuperación del estado local sin duplicados. La verificación integrada debe ejecutar estos casos sobre el SHA de entrega y vincular su reporte a la matriz de aceptación. El acceso al formulario cuando se recarga sin red sigue condicionado por la política de caché indicada en el runbook.

## Variante de integración: datos locales ilegibles (Integrante 3)

**Escenario.** La clave `checkup:offline-inspections` contiene JSON truncado, como dejaría una escritura interrumpida o una edición manual. El caso del Integrante 2 cubre el acceso denegado (`getItem` lanza); este cubre un acceso exitoso con contenido corrupto.

**Riesgo que se controla.** Si una lectura ilegible se tratara como lista vacía, el siguiente **Guardar inspección** escribiría `[nuevo]` sobre el contenido original y las inspecciones pendientes se perderían sin aviso.

**Criterio de recuperación.** La UI muestra `No fue posible leer los registros locales`, no confirma el guardado, conserva el borrador y deja el contenido original byte por byte para el diagnóstico ([runbook](runbook.md#datos-locales-ilegibles)).

**Defecto controlado.** En la copia de trabajo se cambió temporalmente el `catch` de `readInspectionStorage()` (`src/lib/security/storage-guard.ts`) para devolver `{ success: true, records: [] }`, se ejecutaron las pruebas y se restauró el archivo con `git checkout`. El defecto no se integró.

| Ejecución (29/11/2026, Node 24.13.0, Chrome local) | Resultado |
| --- | --- |
| `npx vitest run tests/unit/release-integrity.spec.ts -t "lectura de almacenamiento"` con el defecto | 1 fallida, 6 aprobadas, código `1`: «reporta fallo, no lista vacía, cuando el JSON está truncado». |
| `npx playwright test tests/e2e/release-regression.spec.ts --retries 0` con el defecto | 1 fallida, 1 aprobada, código `1`: no apareció el aviso `No fue posible leer los registros locales`. |
| `npm run verify:all` con el código restaurado | Código `0`: 40 pruebas Vitest y 9 E2E aprobadas. |

[Prueba E2E](../tests/e2e/release-regression.spec.ts) · [Prueba unitaria](../tests/unit/release-integrity.spec.ts)
