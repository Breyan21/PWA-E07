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
| FL-07 | Instalar desde una copia limpia | `npm ci` finaliza sin error en entorno limpio. | No ejecutado en esta aportación. | Sin resultado medido. | Pendiente |
| FL-08 | Aceptar desconexión, recuperación y sincronización | Pruebas demuestran comportamiento acordado por el integrante responsable. | Corresponde al Integrante 2 y su runbook/ejercicio. | Fuera de este alcance; no se acepta aquí. | Bloqueado |
| FL-09 | Validación integral de release | Matriz transversal, README, reporte general y CI revisados por el equipo. | Corresponde al Integrante 3. | No ejecutada en esta aportación. | Pendiente |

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

## Conclusión de aceptación

La aportación del Integrante 1 queda **aprobada para el flujo de interfaz, validación, persistencia local existente y manejo de errores de escritura**, según las pruebas enumeradas. La release integrada **permanece pendiente**: no se declara aceptación final mientras falten la instalación limpia, los trabajos de los integrantes 2 y 3 y la validación general del equipo.
