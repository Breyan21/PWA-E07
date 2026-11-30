# Aceptación del flujo crítico — CheckUp

## Objetivo y alcance

Registrar y verificar la ruta crítica del prototipo CheckUp sin salir del alcance del Integrante 1: consulta de datos sintéticos, detalle, captura con la validación existente, persistencia local y resultado visible. La aceptación aquí es de esta aportación; no equivale a aceptación final de la release ni cubre sincronización real, funcionamiento offline completo o validación integral del equipo.

## Funcionalidades integradas

- `/inspecciones` muestra el listado sintético y el formulario.
- `/inspecciones/[id]` presenta el detalle sintético.
- El formulario utiliza validación, sanitización y almacenamiento protegido ya existentes.
- Los registros aceptados se guardan en `localStorage` y se recuperan al recargar.
- Una falla al escribir no se presenta como un guardado exitoso ni agrega el elemento a la vista.
- El formulario no envía los registros a un servidor. El estado presentado como sincronizado no demuestra una sincronización remota.

## Flujo crítico verificado

1. Abrir `/inspecciones` y consultar los registros sintéticos.
2. Abrir el detalle de `inspection-001`.
3. Enviar una inspección sintética válida y observarla en la lista local.
4. Recargar y confirmar que el registro se recupera del almacenamiento local.
5. Enviar títulos compuestos por espacios o con menos de tres caracteres y comprobar el rechazo sin crear registros.
6. Simular una falla al escribir y comprobar que la interfaz muestra el error en lugar de éxito.

La suite usa contexto nuevo de Playwright por prueba, datos sintéticos y selectores semánticos o `data-testid`. No usa esperas temporizadas arbitrarias ni servicios privados.

## Criterios de aceptación y trazabilidad

| ID | Requisito | Criterio de aceptación | Evidencia | Resultado | Estado |
|---|---|---|---|---|---|
| FL-01 | Abrir y consultar inspecciones | La ruta muestra el encabezado del listado y al menos el enlace de una inspección sintética. | `tests/e2e/critical-flow.spec.ts`, prueba de listado y detalle. | Playwright encontró el listado y el enlace a Laboratorio de Redes. | Aprobado |
| FL-02 | Consultar un detalle | Al seleccionar la inspección, se abre su ruta y aparecen su título e identificador esperados. | `tests/e2e/critical-flow.spec.ts`, prueba de listado y detalle. | Ruta `inspection-001`, título e identificador visibles. | Aprobado |
| FL-03 | Registrar una inspección válida | Un título válido y un estado permitido aparecen en la interfaz y se guardan localmente. | `tests/e2e/critical-flow.spec.ts`, prueba de registro y recarga. | Resultado visible y registro en `localStorage` comprobados. | Aprobado |
| FL-04 | Rechazar entrada inválida | Títulos de espacios y menores al mínimo muestran validación y no producen elementos ni datos guardados. | `tests/e2e/critical-flow.spec.ts`, prueba de entradas inválidas. | Error visible; lista vacía y almacenamiento sin registro. | Aprobado |
| FL-05 | Recuperar persistencia existente | El registro válido permanece visible tras recargar la misma ruta. | `tests/e2e/critical-flow.spec.ts`, prueba de registro y recarga. | Registro y contador local recuperados tras recarga. | Aprobado |
| FL-06 | No confirmar una escritura fallida | Si la escritura local falla, se informa el error, no se muestra éxito y no se agrega el elemento a la lista. | `tests/e2e/critical-flow.spec.ts`, prueba de cuota local fallida. | Falla simulada; error visible y sin registro nuevo. | Aprobado |
| FL-07 | Instalar desde una copia limpia | `npm ci` finaliza sin error en entorno limpio. | `npm ci` ejecutado por el Integrante 3 en la rama de integración. | 412 paquetes desde el lockfile, código 0. | Aprobado |
| FL-08 | Aceptar desconexión, recuperación y sincronización | Pruebas demuestran comportamiento acordado por el integrante responsable. | `tests/e2e/inspection-flow.spec.ts` (Integrante 2), [simulacro](incident-drill.md) y [runbook](runbook.md). | 2/2 casos aprobados dentro de la suite completa; un registro final, solo cambia `syncStatus`. | Aprobado |
| FL-09 | Validación integral de release | Matriz transversal, README, reporte general y CI revisados por el equipo. | `npm run verify:all` (equivalente exacto de `make verify`), `reports/verification.json`, [README](../README.md), [manifiesto](release-manifest.json). | Código 0; ver sección «Validación integral de la release». | Aprobado |

## Resultados realmente obtenidos

- `npm run test:e2e -- tests/e2e/critical-flow.spec.ts`: **4 pruebas aprobadas** en Chromium. La configuración de Playwright construyó la aplicación y arrancó el servidor de producción para la suite.
- `npm run build`: compilación de producción aprobada; Next.js compiló y generó las rutas estáticas y dinámicas con código 0.
- `npm run typecheck`: terminó con código 0.
- `npx eslint src/components/offline-inspection-workflow.tsx tests/e2e/critical-flow.spec.ts`: terminó con código 0.
- La configuración compartida de Playwright define la ejecución E2E completa y el servidor de prueba; no fue modificada.
- `npm ci`, las pruebas E2E restantes y la verificación integral no se ejecutaron.

## Decisiones técnicas y alternativas

- Se creó una suite E2E separada para el flujo crítico en vez de alterar la prueba offline existente, que corresponde a comportamiento compartido con el Integrante 2.
- Se usaron roles accesibles, identificadores existentes del formulario y `data-testid` estable para el resultado local.
- El componente ya invocaba la función de persistencia, pero ignoraba su resultado y actualizaba la vista antes de confirmar la escritura. Ahora actualiza la lista solo tras una escritura exitosa y trata explícitamente errores y límites de almacenamiento.
- No se agregó una nueva dependencia ni configuración de pruebas.
- No se modificó la semántica de sincronización: una transferencia real requiere el trabajo del Integrante 2.

## Limitaciones y riesgos

- El almacenamiento sigue siendo local al navegador y no representa persistencia remota ni respaldo institucional.
- La interfaz existente puede mostrar estado “sincronizado” aunque el contenido no se envíe a un servidor; no debe interpretarse como aceptación de sincronización.
- Esta suite no prueba funcionamiento sin red, restauración ante pérdida de almacenamiento, resolución de conflictos, permisos físicos, accesibilidad transversal ni seguridad dinámica.
- La instalación limpia no se verificó. El entorno observado para esta ejecución fue Node `v22.22.2` y npm `10.9.7`; `package.json` no declara un rango de Node.

## Pendientes de integración

- **Integrante 2:** definir y verificar la persistencia, el comportamiento offline, la sincronización y la recuperación; completar los documentos operativos y ejercicio asignados.
- **Integrante 3:** incluir esta prueba en la verificación general, ejecutar regresiones y CI, completar README y reporte general.
- **Equipo:** revisar la semántica del estado local “sincronizado” antes de presentar la aplicación como conectada a un backend.

## Validación integral de la release (Integrante 3)

Ejecutada el 29/11/2026 en Windows 11 con Node `v24.13.0` y npm `11.6.2`, sobre la rama `semana13/integracion-release-josemiguel-jimenez` (base `631d30a`).

| ID | Requisito | Criterio de aceptación | Evidencia | Resultado | Estado |
|---|---|---|---|---|---|
| RC-01 | Compilación de producción | `next build` termina con código 0. | `npm run build` dentro de `verify:all`. | Rutas estáticas y dinámicas generadas, código 0. | Aprobado |
| RC-02 | Calidad estática | Lint y tipos sin errores. | `npm run lint`, `npm run typecheck`. | Código 0 en ambos. | Aprobado |
| RC-03 | Reglas de dominio y persistencia | Unitarias e integración pasan con cobertura publicada. | `npm run test:coverage` → `coverage/`. | 5 archivos, 40 pruebas; líneas 47.92 %, ramas 42.97 % sobre `src/lib`. | Aprobado |
| RC-04 | Datos ilegibles no se sobrescriben | Con JSON truncado, la app avisa, no escribe y conserva el contenido original y el borrador. | `tests/e2e/release-regression.spec.ts`, `tests/unit/release-integrity.spec.ts`. | Aprobado. Con el defecto controlado (lectura fallida tratada como lista vacía) la unitaria y el E2E fallan con código 1. | Aprobado |
| RC-05 | PII sintética rechazada en la UI | Una CURP inventada en el título muestra error y no se persiste. | `tests/e2e/release-regression.spec.ts`. | Error visible, lista y almacenamiento vacíos. | Aprobado |
| RC-06 | Permisos de dispositivo denegados | Se completa la captura con fallback. | `tests/e2e/device-fallbacks.spec.ts`. | Aprobado. | Aprobado |
| RC-07 | Seguridad y regresión histórica | Suites legacy y de seguridad pasan. | `npm run test:legacy`. | starter, rendering, sync, capabilities y 7 bloques de seguridad en PASS. | Aprobado |
| RC-08 | Suite E2E completa | Todas las pruebas de `tests/e2e/` pasan en una sola corrida. | `npm run test:e2e`. | 9/9 aprobadas en 4 archivos. | Aprobado |
| RC-09 | Manifiesto coherente | Versión, rutas y scripts del manifiesto existen y coinciden con `package.json`. | `tests/unit/release-integrity.spec.ts`, check `release-manifest` de `scripts/verify.mjs`. | Aprobado. | Aprobado |
| RC-10 | Sin secretos | No hay credenciales en archivos rastreados. | `git grep` con el patrón de `public-tests/check.sh`. | Solo menciones en prosa y nombres de paquetes del lockfile. `check.sh` local no es concluyente sin `rg` (ver límites). | Aprobado con observación |
| RC-11 | CI | El workflow ejecuta las etapas y conserva reportes. | `.github/workflows/academic-evaluation.yml` (paso 7 publica `reports/`) y `week-13-w13-integrated-release.yml`. | Checks en verde sobre la rama de integración ([Actions de la rama](https://github.com/Breyan21/PWA-E07/actions?query=branch%3Asemana13%2Fintegracion-release-josemiguel-jimenez)). El enlace de la ejecución sobre el SHA final de `main` se entrega en Classroom junto con el SHA. | Aprobado |

**Decisión del Integrante 3:** Go para la release candidata `0.1.0-rc.1` con las limitaciones de abajo, con CI en verde (RC-11).

**Límites adicionales detectados en la integración:**

- `public-tests/check.sh` imprime `PUBLIC_OK` aunque `rg` no esté instalado: `! rg ...` niega el código 127. Un `PUBLIC_OK` local sin ripgrep no demuestra ausencia de secretos.
- Al leer, los registros que no superan la validación se descartan uno a uno; la siguiente escritura ya no los incluye. El caso total (JSON ilegible) sí está protegido.
- `npm audit` reporta 11 vulnerabilidades en dependencias; no se actualizaron para no alterar la release.

## Conclusión de aceptación

La aportación del Integrante 1 queda **aprobada para el flujo de interfaz, validación, persistencia local existente y manejo de errores de escritura**, según las pruebas enumeradas. Actualización del Integrante 3 (29/11/2026): la instalación limpia, el trabajo del Integrante 2 y la validación general quedaron verificados (FL-07, FL-08, FL-09 y RC-01 a RC-11). La release integrada `0.1.0-rc.1` se **acepta con limitaciones**.
