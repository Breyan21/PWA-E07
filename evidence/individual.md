# Evidencia individual del equipo

> Un solo archivo compartido. Repitan la sección siguiente por cada integrante; cada persona escribe y explica su propia evidencia. Se aceptan evidencias previas equivalentes. El SHA final se entrega en Classroom después del último commit, para evitar modificar el commit que se está identificando.

- Grupo y equipo: A E07
- Repositorio del equipo: https://github.com/Breyan21/PWA-E07.git

## Integrante: José Miguel Jiménez Enríquez

- **Mi contribución concreta y enlace a archivo, commit anterior o revisión:** Me encargué de definir el producto futuro y sus límites. Para ello, completé el archivo `docs/requirements.md` desarrollando el problema, dos escenarios principales (uno con conectividad intermitente), requisitos funcionales (RF) con condiciones de aceptación, requisitos no funcionales (RNF) medibles y los datos sintéticos. Enlace a mi commit: https://github.com/Breyan21/PWA-E07/commit/661be91
- **Decisión que puedo explicar y por qué:** Elegí documentar específicamente el escenario de "Conectividad intermitente" porque es el verdadero problema a resolver en los laboratorios de la UTT. El personal de mantenimiento frecuentemente pierde la señal de internet dentro de los laboratorios, por lo que era crucial establecer el requisito funcional (RF-02) donde el usuario guarda el hallazgo localmente y la aplicación le notifica. Es importante aclarar que estos escenarios offline y de sincronización son requisitos futuros y **no están implementados** en el starter actual de la Semana 1.
- **Comando o prueba proporcionada que ejecuté:** Ejecuté `npm run verify` para validar el entorno y generar el reporte final después de agregar mi documentación.
- **Resultado real que observé:** El comando terminó exitosamente (código 0) y el reporte `reports/verification.json` confirmó la existencia de mi archivo `requirements.md`.
- **Qué verifica esa prueba y qué no verifica:** La prueba verifica automáticamente que el archivo de requisitos existe en la estructura y que el proyecto compila. Sin embargo, **no verifica** la calidad académica de mi análisis, la coherencia de mis escenarios propuestos, ni garantiza que los requisitos futuros definidos realmente funcionen en código.
- **Limitación, dificultad o riesgo que identifiqué:** Un riesgo que identifiqué al redactar los requisitos fue no diferenciar claramente lo que se entrega hoy de lo que se entregará después. Tuve cuidado en aclarar en el documento qué acciones (como listar) corresponden a la Semana 1 y qué acciones (como el guardado offline) son metas a futuro, para evitar prometer cosas que aún no están programadas.
- **Uso de IA:** Se utilizó Antigravity (IA) como apoyo para estructurar el formato de los escenarios y requisitos funcionales de acuerdo a la plantilla y rúbrica. Revisé detalladamente el texto generado para asegurar que el contexto de los laboratorios de la UTT fuera realista y que cumpliera con las instrucciones de la actividad.

## Integrante: Breyan Sebastián Matías Lira

- Mi contribución concreta y enlace: Elaboré `docs/decision-record.md`,
  incluyendo la comparación entre PWA, web tradicional, app nativa y
  multiplataforma; decisión, riesgos, mitigaciones y plan de validación.
  Commit: `9d7c1fc1a9acc1c6ce4d8168625b64140c259db9`.
- Decisión que puedo explicar y por qué: Se eligió una PWA con Next.js
  porque permite iniciar como aplicación web y evolucionar hacia captura
  local y sincronización ante conectividad intermitente. Esto no significa
  que el modo offline ya esté implementado.
- Limitación, dificultad o riesgo que identifiqué: La persistencia local,
  la sincronización y la resolución de conflictos deben implementarse y
  probarse en semanas posteriores.
- Uso de IA: Utilicé Codex para proponer una estructura inicial del ADR;
  revisé el contenido, lo adapté al caso de inspecciones y puedo explicar
  la decisión documentada.

## Integrante: Eduardo Lezama Zárate

- Mi contribución concreta y enlace: lo que hice fue documentar las versiones exactas que utilizamos para asegurar que cualquier otra persona pueda clonar e instalar el proyecto sin enfrentar errores de compatibilidad. Commit: `06c9d6a73427422d6575d98b6f3a593884615918`.
- Decisión que puedo explicar y por qué: el uso de `npm ci` para que todo el equipo instale las versiones exactas del proyecto y evitar que a alguien le falle por tener un paquete distinto.
- Comando o prueba proporcionada que ejecuté: `npm run verify`.
- Resultado real que observé: El comando se ejecutó de principio a fin sin lanzar errores en la terminal. Completó las pruebas de estructura, generó el build optimizado de Next.js y finalmente creó el archivo de reporte en la ruta `reports/verification.json`.
- Qué verifica esa prueba y qué no verifica: Esta prueba sí verifica que tengamos los archivos obligatorios en su lugar y que el proyecto se pueda compilar sin romperse. Lo que NO verifica es la redacción o análisis de los documentos que entregamos, ni tampoco prueba si la aplicación es capaz de funcionar y guardar datos cuando se corta el internet.
- Limitación, dificultad o riesgo identificado: La principal limitación técnica actual es que nuestro proyecto (el starter) todavía funciona como una página web tradicional y no como una PWA. Aún nos falta integrar el archivo manifest, el service worker y la sincronización de datos locales, por lo que si el usuario pierde la conexión ahora mismo, la aplicación simplemente fallará.
- Uso de IA: Utilicé herramientas de inteligencia artificial como apoyo para expandir mi redacción, organizar las ideas derivadas de los resultados de mi terminal y estructurar esta evidencia de manera más completa. 

> No necesitan inventar un error ni escribir pruebas nuevas. «Ejecuté npm test» es insuficiente como explicación: indiquen qué observa la prueba y qué comportamiento queda fuera.

## Integrante: José Miguel Jiménez Enríquez (Semana 2)

- Mi contribución concreta y enlace: Me encargué de asegurar la calidad y reproducibilidad del proyecto para la Semana 2. Creé el archivo de pruebas `tests/manifest.spec.ts` para verificar el Web Manifest y actualicé la documentación en el `README.md`.
- Decisión que puedo explicar y por qué: Decidí escribir la prueba de manifest utilizando el módulo nativo `node:assert/strict` de Node.js en lugar de instalar frameworks pesados como Jest o Playwright. Esto permite mantener las dependencias del proyecto al mínimo, asegurando que la prueba se ejecute muy rápido (y de forma compatible con Node 22+).
- Comando o prueba proporcionada que ejecuté: `node --experimental-strip-types tests/manifest.spec.ts` y `bash public-tests/check.sh`
- Resultado real que observé: El script de bash verificó correctamente la existencia estructural de los nuevos archivos y no arrojó secretos (PUBLIC_OK). Por su parte, la prueba nativa comprobó que el manifest existe, tiene todas sus llaves (`name`, `icons`, `display`, etc) y que los iconos físicos de hecho existen en la carpeta public. El resultado impreso fue `manifest.spec.ts: PASS`.
- Limitación, dificultad o riesgo identificado: Un riesgo que identifiqué fue correr un archivo `.ts` nativamente sin una herramienta preconfigurada. La limitación actual es que la prueba requiere Node 22 (por `--experimental-strip-types`) o ser transpilada, lo cual documenté explícitamente en el README para que cualquiera pueda ejecutarla. Además, el manifest nos permite instalar, pero aún no somos una "verdadera" PWA offline porque no hay Service Worker.
- Uso de IA: Utilicé Antigravity (IA) como pair programmer para ayudarme a entender la división de tareas, sincronizar el repositorio del equipo (copiando los workflows base) y agilizar la sintaxis de las pruebas en Node. Revisé y me cercioré de que los comandos propuestos fueran correctos y comprendo toda la lógica de validación del test generado.

## Integrante: Eduardo Lezama Zárate (Semana 2)

- Mi contribución concreta y enlace: Hice el componente AppShell para que la página esté bien estructurada y manejé los estados visuales.
- Decisión que puedo explicar y por qué: Para mostrar los estados (carga, error, etc.), implementé una estructura que nos permite simular cómo se verá la app en las diferentes fases de carga de datos sin tener que conectarnos a una base de datos real.
- Comando o prueba proporcionada que ejecuté: Usé la tecla Tab para navegar por la página sin el ratón.
- Resultado real que observé: Comprobé que el menú y los enlaces se seleccionan bien y que al interactuar con ellos el contenido es accesible por teclado sin romper el diseño.
- Limitación, dificultad o riesgo identificado: El botón de Error de conexión o los estados visuales son solo una simulación visual. Como todavía no configuramos la parte que trabaja sin internet, la aplicación no puede detectar por sí sola si el dispositivo se queda sin wifi. Además, puedo cambiar rápido los textos, los colores de las alertas de error, o hacer que las tarjetas de las inspecciones se acomoden diferente en la pantalla modificando el archivo page.tsx.
- Uso de IA: Usé inteligencia artificial para ayudarme a juntar los componentes de React con el código CSS que ya existía, revisando que el diseño original de la página no se desacomodara.

## Integrante: Breyan Sebastián Matías Lira (Semana 2)

- Mi contribución concreta y enlace: Configuré la estructura global de la PWA. Añadí el archivo `public/manifest.webmanifest` definiendo las propiedades de instalación y los iconos. También integré estos metadatos en `src/app/layout.tsx`.
- Decisión que puedo explicar y por qué: Decidí establecer el `display` como `standalone` para garantizar que la aplicación se sienta nativa al ser instalada.
- Comando o prueba proporcionada que ejecuté: Ejecución local (`npm run dev`) y revisión de DevTools.
- Resultado real que observé: Revisé las DevTools (Application > Manifest) y comprobé que el navegador reconoce correctamente el archivo, detecta los iconos generados y declara que la aplicación es instalable sin errores.
- Limitación, dificultad o riesgo identificado: El manifest está listo y permite la instalación en dispositivos, pero si perdemos conexión, la aplicación no funcionará offline hasta que configuremos un Service Worker en las próximas semanas.
- Uso de IA: Utilicé asistentes de IA para validar que el formato JSON del webmanifest cumpliera con el estándar de PWA y para configurar correctamente las rutas de los iconos sin romper el layout en Next.js.




## Integrante: Eduardo Lezama Zárate (Semana 3)

- Mi contribución concreta y enlace: Creación del Service Worker (sw.js) para manejar el guardado local y diseño de la pantalla sin conexión (offline.html). 
Enlace / Commit SHA: 1cc32b04464fd750a48c4b6969ea384d1e287b66
- Decisión que puedo explicar y por qué: Decidí que solo se guarden cosas públicas como logos y la vista básica y nada de datos privados para que no nos roben información. También hice que la app no se actualice de golpe, para no cerrarle o reiniciarle la pantalla en la cara a la persona que la esté usando.
- Comando o prueba proporcionada que ejecuté: Desde las herramientas de desarrollo del navegador (DevTools), fui a la pestaña Network y cambié la conexión a Offline. Sin internet, navegué por la página y luego intenté entrar a un enlace inventado.
- Resultado real que observé:La página principal siguió cargando perfectamente desde la memoria del navegador. Al entrar al enlace equivocado, el sistema detectó la falla y me mostró correctamente mi pantalla de "Sin conexión a Internet".
- Limitación, dificultad o riesgo identificado: El problema es que el espacio que usamos para guardar la página no tiene un límite. Si se usa mucho, le podemos llenar la memoria del teléfono al usuario sin darnos cuenta.
- **Uso de IA: Utilicé para entender cómo interceptar la falta de internet. Validé todo manualmente apagando la red de mi navegador para comprobar que funcionara correctamente.

## Integrante: Breyan Sebastián Matías Lira (Semana 3)

- Mi contribución concreta y enlace: Implementé la lógica de registro, ciclo de vida y actualización segura del Service Worker (`src/lib/pwa/register-service-worker.ts`), el componente cliente con interfaz de actualización explícita (`src/components/service-worker-registration.tsx`) y su integración no bloqueante en el layout raíz (`src/app/layout.tsx`). Enlace / Commit SHA: `c78d6e7a250dfbf0aba206148d6cd922863d81dc`.
- Decisión que puedo explicar y por qué: Decidí que cuando haya una versión nueva, la app no se actualice ni se recargue sola. En su lugar, le mostramos un aviso con un botón para actualizar cuando el usuario quiera, evitando interrumpirlo o que pierda los datos de la inspección que esté llenando en ese momento. También aseguré que si el registro del Service Worker llega a fallar o el navegador no lo soporta, la aplicación no se rompa y se pueda seguir usando normalmente en línea.
- Comando o prueba proporcionada que ejecuté:
  1. `npm run build`: Para validar la compilación limpia de Next.js, tipos de TypeScript y empaquetado del componente en producción.
  2. `npm run verify`: Para ejecutar la suite de verificación técnica de la estructura del proyecto.
  3. Pruebas de ciclo de vida en Node.js: Validando el retorno seguro en SSR (`null`), detección de worker en espera (`waiting`), y el envío de mensajes `{ type: 'CLEAR_RUNTIME_CACHE' }` y `{ type: 'SKIP_WAITING' }`.
- Resultado real que observé:
  1. `npm run build` completó con éxito (código de salida 0), compilando la ruta `/` en 10.6 kB sin advertencias de tipos.
  2. `npm run verify` finalizó con status `"pass"` en la verificación técnica.
  3. La prueba de ciclo de vida confirmó que al ejecutar `applyUpdate`, el worker en espera recibe la orden de invalidar caché y tomar el control (`skipWaiting`), y el evento `controllerchange` dispara la recarga limpia.
- Limitación, dificultad o riesgo identificado: Si la persona usuaria pospone indefinidamente la actualización mediante "Más tarde", continuará ejecutando una versión en caché que podría quedar desfasada frente a cambios en la API del backend o en esquemas de datos futuros. Además, si el usuario tiene múltiples pestañas abiertas simultáneamente, se debe contemplar la coordinación entre clientes para que todas las pestañas adopten el nuevo worker de forma sincronizada.
- Uso de IA y validación humana: Utilicé Antigravity (IA) como asistente de pair programming para diseñar la arquitectura del ciclo de vida del Service Worker según las especificaciones del W3C y armar la interfaz accesible del componente con los estilos del proyecto. Validación humana: Revisé minuciosamente el código para asegurar que no existieran recargas automáticas destructivas, verifiqué los mensajes de consola requeridos, ejecuté la compilación y pruebas locales, y validé que la solución responde exactamente a los criterios de evaluación de la Semana 3.

## Integrante: José Miguel Jiménez Enríquez (Semana 3)

- Mi contribución concreta y enlace: Redacté la estrategia de caché detallada (`docs/cache-strategy.md`), creé los archivos de validación estática (`tests/service-worker.spec.ts` y `tests/offline.spec.ts`) y actualicé las instrucciones y límites técnicos en el `README.md`.
- Decisión que puedo explicar y por qué: Decidí mantener la validación estática en Node.js (usando `node:assert/strict`) para analizar directamente el contenido del archivo `sw.js`. Al no depender de navegadores *headless* o herramientas complejas de simulación de red, garantizamos que las pruebas sean ultraligeras, deterministas y altamente reproducibles en el entorno de evaluación CI, sin inflar las dependencias del proyecto.
- Comando o prueba proporcionada que ejecuté: Ejecuté `node --experimental-strip-types tests/service-worker.spec.ts` y `node --experimental-strip-types tests/offline.spec.ts` de forma local, seguidos por `npm run verify`.
- Resultado real que observé: Las pruebas de Node marcaron `PASS` exitosamente comprobando el precache, la versión de cachés, el rechazo de peticiones cross-origin/no-GET, y el mecanismo de actualización. Posteriormente, `npm run verify` compiló la app sin errores.
- Limitación, dificultad o riesgo identificado: Probar Service Workers de manera estática (con Regex/AST) tiene el riesgo de que cualquier cambio menor de formato en el código de Lalo/Breyan podría hacer fallar el test, a diferencia de una prueba *End-to-End* en navegador. Por otro lado, un límite fuerte de nuestra app hoy es que, aunque aparenta funcionar "offline", fallará si el usuario intenta enviar un formulario o inspección sin red, ya que no tenemos Background Sync.
- Uso de IA: Utilicé asistencia de IA para ayudarme a trazar los patrones de expresiones regulares requeridos para el análisis estático de las pruebas y estructurar la documentación de la caché; validé los scripts ejecutándolos localmente para confirmar que logran atrapar fallas si se elimina parte del Service Worker.

## Integrante: Eduardo Lezama Zárate (Semana 4)


- Mi contribución concreta y enlace: Desarrollé la ruta de detalle en servidor (`src/app/inspecciones/[id]/page.tsx`) y el componente de estado de carga accesible (`src/components/loading-state.tsx`). Enlace / SHA: f89fb6d7e8cb343e108b54e13cc37a80531b1a93
- Decisión que puedo explicar y por qué: La vista de detalle se beneficia enormemente del Server-Side Rendering (SSR) porque permite una carga inicial directa con el HTML ya construido, mejora el SEO al exponer los datos de la inspección a los motores de búsqueda, y reduce el tamaño del bundle de JavaScript que se envía al cliente.
- Comando o prueba ejecutada: Ejecuté localmente `npm run build`, seguido de `npm run test --if-present -- --run` para verificar la suite de pruebas, y comprobé manualmente la vista de detalle y el caso de error 404 navegando a `/inspecciones/inspection-999` (como alternativa en Windows a `make verify`).
- Resultado real que observé:El proyecto compiló sin errores de hidratación (`hydration mismatch`). Al solicitar un ID inexistente, el servidor respondió correctamente con la página 404 sin romper la aplicación.
- Qué verifica esa prueba y qué no verifica: La compilación verifica que el código del servidor no tenga dependencias del cliente (como `useState`). La prueba manual verifica que la navegación funcione, pero no verifica automáticamente el tiempo exacto de TTFB en una conexión real con alta latencia.
- Limitación, dificultad o riesgo identificado: El riesgo del SSR es que dependemos completamente del tiempo de respuesta del servidor (TTFB); si la consulta a la base de datos es lenta, el usuario verá una pantalla en blanco antes de recibir el HTML, a diferencia del CSR donde vería un esqueleto de carga inmediatamente.
- Uso de IA: utilicé Gemini como asistente para analisar el componente de carga asegurando que incluyera los atributos de accesibilidad (`role="status"`, `aria-busy="true"`) requeridos en la rúbrica y para validar el manejo de la función `notFound()` en el App Router de Next.js. la implementación  y las pruebas en el navegador las realicé yo.

## Integrante: Breyan Sebastián Matías Lira (Semana 4)

- Mi contribución concreta y enlace: Desarrollé la ruta de listado interactiva en cliente (`src/app/inspecciones/page.tsx`), integrando la gestión de estados (`data`, `isLoading`, `error`), retardo sintético de red (700ms), filtrado reactivo por estado y búsqueda en tiempo real, junto con el mecanismo de simulación de fallo de red y el botón de recuperación/reintento ("Retry Button"). Enlace / Commit SHA: `8390d1a4b3b435129c220a17fb02a5146fd35460` (commit corto: `8390d1a`).
- Decisión que puedo explicar y por qué: Se seleccionó Client-Side Rendering (CSR) con `'use client'` para la vista de listado porque es una interfaz altamente interactiva donde el usuario necesita buscar en tiempo real, alternar filtros por estado y manipular datos sin incurrir en viajes de ida y vuelta al servidor ni recargar la página. Además, permite gestionar estados de carga progresivos (`LoadingState`) y presentar mecanismos locales de recuperación ante fallos de conexión (botón de reintento), fundamentales para el contexto de conectividad intermitente de la PWA.
- Comando o prueba ejecutada:
  1. `npm run build`: Para comprobar la compilación limpia de la ruta CSR, la división de bundles (3.7 kB First Load JS) y la validación estricta de tipos de TypeScript.
  2. `npm run test`: Para validar la suite de pruebas del proyecto.
  3. Navegación manual y de accesibilidad con teclado (Tab, Shift+Tab, Enter) probando:
     - Estado de carga inicial con retardo de 700ms mostrando el componente `LoadingState`.
     - Filtrado interactivo por estado ("Todos", "Sin incidencias", "Requiere atención") y buscador por texto.
     - Simulación deliberada de fallo de conexión activando el checkbox "Simular fallo de conexión", verificando la alerta visual y recuperando el flujo exitosamente con el botón "Reintentar recuperación".
     - Navegación hacia las rutas de detalle `/inspecciones/[id]`.
- Resultado real que observé: `npm run build` completó con éxito (código de salida 0), identificando `/inspecciones` como ruta pre-renderizada estática del lado del cliente y `/inspecciones/[id]` como SSR dinámica en servidor. La interactividad de filtros y búsqueda respondió de manera instantánea en el navegador, y al forzar el fallo de red, la interfaz mostró correctamente el estado de error (`role="alert"`) y se recuperó sin recargar la página completa al pulsar "Reintentar recuperación".
- Qué verifica esa prueba y qué no verifica: Verifica que el componente no genera errores de sintaxis, tipos o discrepancias de hidratación (`hydration mismatch`), que los estados de carga y error son accesibles y operables, y que el usuario puede recuperarse del error sin perder el estado de la aplicación. No verifica el comportamiento ante condiciones de red reales en dispositivos móviles de gama baja con JavaScript fuertemente estrangulado (CPU throttling).
- Limitación, dificultad o riesgo identificado: La principal limitación técnica de CSR radica en el costo de descarga y ejecución del bundle de JavaScript en el cliente: en redes muy lentas o dispositivos con recursos limitados, el First Contentful Paint (FCP) y Time to Interactive (TTI) se ven penalizados en comparación con SSR, ya que el navegador no puede renderizar el contenido hasta que el bundle JS haya sido descargado, parseado y ejecutado. Si el usuario tiene JavaScript deshabilitado o bloqueado, la vista no renderizará datos.
- Uso de IA y validación humana: Utilicé Antigravity (IA) como asistente de pair programming para diseñar la estructura de los estados (`isLoading`, `error`, `data`) con React hooks (`useState`, `useEffect`, `useCallback`, `useMemo`), y para implementar la navegación accesible por teclado y atributos ARIA (`role="alert"`, `aria-live="polite"`, `aria-pressed`). Validación humana: Revisé y ajusté los tiempos de latencia simulada (700ms), verifiqué la compatibilidad con los tokens de diseño de `globals.css`, ejecuté `npm run build` en consola confirmando código 0 y comprobé manualmente los flujos de carga, filtrado, error y reintento en el navegador.

## Integrante: José Miguel Jiménez Enríquez (Semana 4)

- **Mi contribución concreta y enlace:** Creé la suite automatizada de pruebas `tests/rendering.spec.ts` y documenté el análisis y reporte de ingeniería en `docs/rendering-decision.md`. También actualicé el `README.md` con las instrucciones de ejecución y coordiné la recopilación de evidencias en `evidence/individual.md`. (El commit SHA se añade al entregar tras pushear la rama).
- **Decisión que puedo explicar y por qué:** Decidí usar validación de AST y expresiones regulares con `node:assert/strict` nativo para `tests/rendering.spec.ts` en lugar de instalar un framework *End-to-End* como Playwright. Esto fue elegido para maximizar la velocidad de la suite en el CI y evitar problemas de configuración y descarga de binarios de navegadores. Además, el script fue diseñado para correr velozmente en modo pipeline.
- **Comando o prueba ejecutada:** Ejecuté localmente `npm run build`, seguido de `npm test -- --run` y `bash public-tests/check.sh`.
- **Resultado real que observé:** El comando `npm run build` identificó correctamente la generación estática y la página renderizada por servidor con éxito; `npm test -- --run` finalizó marcando `rendering.spec.ts: PASS` (verificando la estructura, las directivas y la semántica CSR/SSR), y `check.sh` emitió `PUBLIC_OK`.
- **Qué verifica esa prueba y qué no verifica:** La suite `rendering.spec.ts` verifica determinísticamente que `[id]/page.tsx` no esté usando directivas de cliente y contenga manejo de `notFound()`, y que `inspecciones/page.tsx` realmente sea `'use client'` e invoque correctamente al `LoadingState`. Sin embargo, no verifica la funcionalidad interactiva en tiempo real (que el input filtre elementos) en un navegador real.
- **Limitación, dificultad o riesgo identificado:** Un riesgo importante de usar análisis estático para validar código React (mediante Regex) es la fragilidad. Si mis compañeros modifican sutilmente el formateo, importan los componentes con alias distintos o abstraen la directiva `'use client'` a un layout padre, la prueba podría arrojar un falso positivo/negativo y fallar el flujo de Integración Continua, a pesar de que el código sea completamente funcional en producción.
- **Uso de IA:** Se utilizó la IA (Antigravity) como asistente para el desarrollo integral: generé la plantilla inicial del test estático validando el uso de `node:assert/strict`, obtuve la estructura base comparativa CSR vs SSR del ADR que posteriormente amplié y refine, y ajusté las instrucciones de actualización en el `README.md`. Todo fue validado humanamente ejecutando localmente el código de test y verificando el cumplimiento de la rúbrica.

## Integrante: José Miguel Jiménez Enríquez (Semana 5)

- **Mi contribución concreta y enlace:** Diseñé e implementé la política de resolución de conflictos LWW determinista (`src/lib/sync/conflict-policy.ts`), la memoria técnica (`docs/sync-policy.md`) y la suite unitaria de validación (`tests/sync.spec.ts`). (El SHA final exacto es provisto en la plataforma, el código pertenece al flujo actual).
- **Decisión que puedo explicar y por qué:** Decidí combinar Vectores de Versión con Last-Write-Wins (LWW) en lugar de un *3-Way Merge* porque una PWA móvil necesita una política ligera que opere en offline sin ocupar demasiada memoria. Priorizar la `version` sobre el `updatedAt` soluciona los problemas comunes del *Clock Skew* en el que el reloj local de un teléfono puede estar muy desfasado, manteniendo el determinismo absoluto al fusionar cambios.
- **Comando o prueba ejecutada:** `npm test -- --run` y `npm run build`
- **Resultado real que observé:** El módulo de compilación superó todas las dependencias TypeScript. En consola, obtuve la verificación `sync.spec.ts: PASS`, comprobando con éxito la lógica idempotente al bloquear duplicados, y determinando un ganador claro (`CLIENT_WINS` o `SERVER_WINS`) al simular empatos de tiempo o choques de versiones.
- **Qué verifica esa prueba y qué no verifica:** La suite de pruebas valida la lógica en memoria de `SyncQueue`: comprueba el encolamiento, el conteo estricto del *retry backoff*, y la política algorítmica de conflictos al inyectar objetos simulados. Sin embargo, no verifica la persistencia real a disco (IndexedDB) ni prueba una conexión de red HTTP real con latencia.
- **Limitación, dificultad o riesgo identificado:** El riesgo inminente de esta versión es que la `SyncQueue` reside únicamente en memoria (`private queue = []`). Si la aplicación (la PWA) se recarga o el teléfono mata el proceso del navegador, todos los encolados que estaban en estado 'pending' se evaporarán hasta que el compañero de persistencia conecte su esquema al LocalStorage/IndexedDB.
- **Uso de IA:** La herramienta IA fue requerida como copiloto (pair programmer) para agilizar el boilerplate del test de Node puro (`node:assert`) con los objetos inyectados de tipo `SyncOperation` definidos por mi compañero, y para pulir la explicación algorítmica y ventajas de LWW contra 3-Way Merge expuestas en el archivo Markdown. Validado personalmente revisando línea a línea que no tuvieran errores de sintaxis y corriendo los comandos expuestos en mi terminal.


## Integrante: Eduardo Lezama Zárate (Semana 5)

- **Mi contribución concreta y enlace:** Implementé la capa de persistencia local y el esquema de datos en `src/lib/storage/schema.ts`, definiendo las interfaces (`InspectionRecord`, `SyncOperation`) y las utilidades para gestionar el estado de las operaciones offline[cite: 18]. Enlace / SHA: d3410f5e459888e8da311d0394f1ab0532d47181
- **Decisión que puedo explicar y por qué:** Incluí metadatos obligatorios como el `mutationId` único y `timestamp` en el esquema de la operación. Esta decisión es fundamental para soportar la idempotencia, ya que permite a la capa de orquestación identificar si una mutación ya fue procesada y evitar la duplicación de registros en caso de reintentos.
- **Comando o prueba ejecutada:** Ejecuté `npm run build` para comprobar el tipado estricto de TypeScript sin dependencias no declaradas y probé la generación local de los objetos `SyncOperation`.
- **Resultado real que observé:** El código compila limpiamente sin advertencias de tipos en Node. Las funciones auxiliares construyen los objetos con los metadatos correctos y el estado inicial `pending`.
- **Limitación, dificultad o riesgo identificado:** La resiliencia offline está limitada por las cuotas de almacenamiento local del navegador[cite: 19]. Además, existe una degradación crítica si el usuario borra manualmente los datos del sitio desde las opciones del navegador, lo que resultaría en la pérdida irrecuperable de las inspecciones no sincronizadas[cite: 19].
- **Uso de IA:** Utilicé Claude/Gemini para ayudarme a estructurar rápidamente las interfaces en TypeScript y asegurar que la sintaxis de las funciones puras no generara efectos secundarios ni rompiera el build. Las validaciones lógicas las revisé manualmente.

## Integrante: Breyan Sebastián Matías Lira (Semana 5)

- Mi contribución concreta y enlace: Desarrollé el motor de cola de sincronización con despacho ordenado (FIFO), control de idempotencia por `mutationId` y resiliencia con retroceso exponencial (*exponential backoff*) en `src/lib/sync/queue.ts`. Enlace / Commit SHA: `b984fa0b288abb5ab11639aacba3dfe3be92b3b9` (commit corto: `b984fa0`).
- Decisión que puedo explicar y por qué: Decidí implementar una cola estricta FIFO con verificación doble de idempotencia basada en el `mutationId`: se valida tanto contra las operaciones que ya están pendientes en la cola como contra el registro histórico de mutaciones ya procesadas (`processedMutationIds`). Esto garantiza que ante fallos intermitentes de red o reintentos automáticos, una misma inspección creada o actualizada offline jamás se despache duplicada al servidor. Además, configuré una estrategia de retroceso exponencial (`baseDelayMs * 2^(retryCount - 1)`) limitada a un máximo de 3 reintentos (`maxRetries`), marcando la operación como `'failed'` si se agotan los intentos para no bloquear indefinidamente la cola ni saturar la red con tormentas de peticiones.
- Comando o prueba ejecutada:
  1. `npm run build`: Para comprobar la integración de tipos con `schema.ts`, la ausencia de dependencias externas no declaradas y la compilación limpia del proyecto en Next.js.
  2. `npm test`: Para asegurar que la suite global continúe pasando con código de salida 0 (`starter.spec.mjs: PASS`, `rendering.spec.ts: PASS`).
  3. Pruebas unitarias de la lógica de cola:
     - Encolado de mutación válida y descarte inmediato de duplicados con el mismo `mutationId` (retornando `false`).
     - Despacho secuencial (FIFO) y transición de estado a `'synced'` con registro en el histórico.
     - Simulación de fallo de red transitorio con captura de error, incremento de `retryCount`, cálculo de delay de backoff y marcaje a `'failed'` al alcanzar el límite de 3 reintentos.
- Resultado real que observé: El comando `npm run build` completó con éxito (código de salida 0) sin advertencias de tipos. Las pruebas de la cola confirmaron el descarte de mutaciones duplicadas tanto antes como después de haber sido procesadas, el avance secuencial de la cola y la transición controlada a `'failed'` tras 3 intentos fallidos sin provocar un cuelgue ni lanzar excepciones no controladas.
- Qué verifica esa prueba y qué no verifica: Verifica que la cola maneja de forma determinista las mutaciones en memoria, respeta el orden FIFO, previene duplicados y gestiona los reintentos con backoff. No verifica la persistencia de la cola entre recargas completas del navegador (lo que requerirá sincronizar el estado de la cola con IndexedDB/localStorage en incrementos posteriores) ni la resolución semántica de conflictos cuando el servidor ya tiene una versión más reciente (responsabilidad delegada a la política de conflictos del Integrante 3).
- Limitación, dificultad o riesgo identificado: Si el usuario cierra la pestaña o recarga la aplicación mientras la cola en memoria tiene operaciones pendientes sin haber sido guardadas en IndexedDB, las mutaciones no procesadas podrían perderse si no se cuenta con una capa de persistencia reactiva que restaure la cola al iniciar. Además, si el reloj del dispositivo cliente está descalibrado, los retardos relativos de reintento podrían no coincidir con las expectativas del servidor.
- Uso de IA: Utilicé Antigravity (IA) como asistente de pair programming para diseñar la estructura de la clase `SyncQueue` con TypeScript estricto, la fórmula matemática del retroceso exponencial con tope superior y la lógica de descarte por idempotencia. Validación humana: Revisé minuciosamente el código, verifiqué que no existieran fugas de memoria en el procesamiento asíncrono, ajusté los valores por defecto (`maxRetries: 3`, `baseDelayMs: 200`), y ejecuté las pruebas de build y suite localmente.


## Integrante: Eduardo Lezama Zárate (Semana 6)

- Estudiante: Eduardo Lezama Zarate
- Commit SHA evaluado: da2fe290bc557a32a0f811456325686074a72c61
- Decisión técnica que puedo explicar: Implementé la solicitud de la cámara (`getUserMedia`) exclusivamente bajo demanda para respetar los permisos mínimos. Manejé las excepciones utilizando `error: unknown` y leyendo la propiedad `name` de forma segura para garantizar la integridad del tipado estricto. Además, diseñé la función `releaseCameraStream` para iterar sobre los `MediaStreamTracks` y ejecutar `.stop()`, asegurando que el hardware se libere por completo tras su uso.
- Prueba que ejecuté y resultado: Escribí una prueba unitaria determinista usando `node:assert/strict` y la integré en el script de pruebas de `package.json`. En la prueba, reemplacé `getUserMedia` con un mock que rechaza la promesa con un `NotAllowedError`. El resultado verificó exitosamente que el código atrapa el error, establece `success` en `false`, `stream` en `null` y activa correctamente la bandera `fallbackTriggered: true` sin interrumpir la ejecución.
- Limitación o fallo diagnosticado: La API `mediaDevices` exige estrictamente un contexto seguro (HTTPS) para operar. En entornos HTTP que no sean localhost, el navegador bloquea el acceso al hardware silenciosamente, forzando a la aplicación a depender siempre del mecanismo de fallback (como un input de archivo tradicional).
- Cambio que podría defender o modificar en vivo: Podría demostrar cómo invertir la cámara predeterminada (de la trasera a la frontal) modificando la propiedad `facingMode` de `'environment'` a `'user'` dentro de los constraints de video en la solicitud inicial.
- Uso declarado de IA: utilize gemini para validar la sintaxis segura en TypeScript del bloque try-catch y para ayudarme a hacer el mock del objeto `navigator` en la suite de pruebas sin depender de librerías externas. Revisé y ejecuté manualmente el código para confirmar que cumpliera con las aserciones de `node:assert`.

## Integrante: Breyan Sebastián Matías Lira (Semana 6)

- Mi contribución concreta y enlace: Desarrollé el módulo de geolocalización en `src/lib/device/geolocation.ts` con lectura puntual bajo demanda, minimización de datos y degradación elegante hacia coordenadas sintéticas, además de extender la suite de pruebas unitarias en `tests/capabilities.spec.ts`. Enlace / Commit SHA: `94b43b14ca0a88d9055d8d5e3dad662c43072d58` (commit corto: `94b43b1`).
- Decisión que puedo explicar y por qué: Apliqué el principio de permisos mínimos y privacidad solicitando la ubicación mediante una llamada puntual `getCurrentPosition` en lugar de una suscripción continua `watchPosition`, protegiendo la privacidad del inspector y minimizando el consumo de batería en campo. Además, configuré parámetros balanceados (`enableHighAccuracy: false`, `timeout: 5000`, `maximumAge: 60000`) y diseñé un fallback funcional sintético (`SYNTHETIC_FALLBACK_COORDINATES`) que garantiza que cuando la API no esté disponible o el usuario deniegue el permiso (`PERMISSION_DENIED`), la PWA no bloquee el registro de la inspección y marque transparentemente `fallbackTriggered: true` y `isSyntheticFallback: true`.
- Comando o prueba ejecutada:
  1. `npm run build`: Para comprobar la integración de tipos con TypeScript y la compilación limpia del proyecto en Next.js.
  2. `npm test`: Para validar la suite completa de pruebas (`starter`, `rendering`, `sync` y `capabilities`).
  3. Pruebas unitarias de geolocalización en `tests/capabilities.spec.ts`:
     - Verificación de fallback funcional ante rechazo de permiso (`error.code === 1` - `PERMISSION_DENIED`) retornando coordenadas sintéticas por defecto.
     - Obtención exitosa de coordenadas reales simuladas (`latitude`, `longitude`, `accuracy`) con `fallbackTriggered: false`.
     - Manejo seguro ante entornos sin soporte de geolocalización (SSR o navegadores antiguos) sin lanzar excepciones no controladas.
- Resultado real que observé: El comando `npm run build` completó con éxito (código de salida 0) sin advertencias de tipos. La suite `npm test` finalizó con status PASS en todos los casos: `✓ Geolocalización: fallback ante PERMISSION_DENIED`, `✓ Geolocalización: obtención exitosa de coordenadas` y `✓ Geolocalización: fallback ante entorno no soportado`.
- Qué verifica esa prueba y qué no verifica: La prueba verifica determinísticamente que ante la denegación de permisos o ausencia de la API, el sistema captura el código de error, activa la bandera `fallbackTriggered`, asigna las coordenadas sintéticas de respaldo y mantiene la estabilidad de la aplicación. No verifica la precisión física del GPS en condiciones climáticas adversas o dentro de edificios con blindaje estructural donde la señal de satélite es nula.
- Limitación, dificultad o riesgo identificado: La API de geolocalización requiere un contexto seguro (HTTPS o localhost) y depende de los permisos del sistema operativo además de los del navegador. En dispositivos móviles dentro de sótanos o laboratorios cerrados, la obtención de coordenadas puede agotar el timeout de 5000ms antes de fijar satélites, por lo que el diseño del fallback a coordenadas sintéticas o manuales es indispensable para la continuidad operativa.
- Uso de IA: Utilicé Antigravity (IA) como asistente de pair programming para diseñar los tipos de retorno estructurado (`GeolocationResult`), estructurar el mock del objeto `navigator.geolocation` con `PositionCallback` y `PositionErrorCallback` en `capabilities.spec.ts` usando `node:assert/strict`, y redactar la justificación técnica de privacidad y minimización de datos. Validación humana: Revisé minuciosamente el código, verifiqué que no existieran dependencias externas no declaradas y ejecuté la suite completa de pruebas y el build localmente.

## Integrante: José Miguel Jiménez Enríquez (Semana 6)

- **Mi contribución concreta y enlace:** Diseñé e implementé el módulo cliente de notificaciones (`src/lib/notifications/client.ts`) con tipado estricto y fallback in-app funcional, unifiqué y expandí la suite integral de pruebas automatizadas en `tests/capabilities.spec.ts`, redacté la memoria técnica en `docs/capabilities.md` y actualicé `README.md` con las instrucciones de ejecución y verificación. (El commit SHA se añade al registrar la entrega en la plataforma al finalizar).
- **Decisión que puedo explicar y por qué:** Decidí que las notificaciones requieran consentimiento explícito del usuario (`requestNotificationPermission`) exclusivamente tras un gesto intencional (como pulsar el interruptor de alertas o despachar una inspección terminada), en estricto apego al principio de permisos mínimos (*least privilege*). Además, diseñé un mecanismo de fallback in-app funcional (`isInAppFallback: true` y despacho de `InAppNotification` mediante evento de ventana y callback) que garantiza que si el usuario deniega el permiso o el navegador carece de soporte (o se ejecuta en SSR), el aviso de cambio de estado se muestre visualmente en pantalla en vez de lanzar una excepción fatal o silenciar la alerta.
- **Comando o prueba ejecutada:**
  1. `npm test`: Para ejecutar la suite completa de pruebas unitarias (`starter.spec.mjs`, `rendering.spec.ts`, `sync.spec.ts` y `capabilities.spec.ts`).
  2. `npm run build`: Para verificar la compilación limpia en Next.js, resolución de rutas y consistencia de tipos en TypeScript.
  3. `npm run verify`: Para ejecutar la auditoría de integridad técnica y generar el reporte en `reports/verification.json`.
  4. `bash public-tests/check.sh`: Para validar la presencia de todos los artefactos requeridos y la ausencia de cadenas no autorizadas.
- **Resultado real que observé:**
  1. `npm test` finalizó exitosamente (código 0), pasando todas las pruebas de hardware y notificaciones: detección de soporte, solicitud de permisos, despacho exitoso con permiso concedido, fallback in-app ante permiso denegado por el usuario, fallback ante entorno no soportado (SSR) y fallback ante error en el constructor.
  2. `npm run build` completó con éxito (código 0), generando las páginas estáticas y dinámicas sin errores de tipos ni advertencias.
  3. `check.sh` emitió `PUBLIC_OK` confirmando la existencia de los cinco artefactos obligatorios.
- **Qué verifica esa prueba y qué no verifica:** La suite `tests/capabilities.spec.ts` verifica determinísticamente que las funciones capturan los errores de permisos (`denied`, `NotAllowedError`, `PERMISSION_DENIED`), activan la bandera `fallbackTriggered: true`, generan los datos sintéticos / mensajes in-app correspondientes y no arrojan errores no controlados. Lo que no verifica es la apariencia visual renderizada en un dispositivo físico específico (por ejemplo, el diseño del banner del sistema operativo o el color de los leds de la cámara física).
- **Limitación, dificultad o riesgo identificado:** La limitación primordial de las notificaciones web es que muchos navegadores móviles modernos restringen la instanciación directa vía `new Notification()` exigiendo un registro previo de Service Worker (`registration.showNotification`). Nuestro cliente mitiga esto capturando el error del constructor y redirigiéndolo de inmediato al canal in-app. Asimismo, si el usuario desactiva las notificaciones a nivel de sistema operativo en los ajustes del teléfono, el navegador puede reportar un estado inconsistente, por lo que el fallback visual in-app es imprescindible para la confiabilidad del sistema.
- **Uso de IA:** Utilicé Antigravity (IA) como copiloto de pair programming para estructurar las aserciones de mock de `Notification` y `window` en Node puro usando `node:assert/strict`, y para organizar la redacción de la matriz de capacidades y mitigaciones de privacidad en `docs/capabilities.md`. Todo el código fue probado y validado manualmente ejecutando la suite de pruebas y el build localmente en la terminal.



## Semana 8

- Nombre: Eduardo Lezama Zárate
- Grupo y equipo: 10 A - Equipo E07
- Enlace / Commit SHA: 7658dd375edb84788ddee5c57f563e092d3ccfce
- Mi contribución de esta semana y enlace: Configuración de Vitest, pruebas unitarias de validación e idempotencia, y prueba de integración de persistencia offline. Enlace / SHA: [PEGA_TU_SHA_AQUI]
- Decisión técnica y motivo: Elegí configurar Vitest acotando la ejecución a las carpetas `tests/unit/` y `tests/integration/`, excluyendo explícitamente `tests/e2e/`. El motivo es garantizar una ejecución rápida en Node utilizando `jsdom` para las pruebas de integración, dejando que Playwright maneje las interacciones reales del navegador. Habilité la cobertura V8 para generar los reportes requeridos por el pipeline.
- Prueba/comando que ejecuté: `npx vitest run tests/unit tests/integration --coverage`
- Resultado observado y enlace al reporte: Las 4 pruebas pasaron exitosamente en 1.10s y se generó el reporte de cobertura V8 en terminal.
- Qué demuestra y qué no demuestra: Demuestra que la estructura de pruebas, las aserciones lógicas y la configuración de Vitest funcionan localmente de manera determinista. No demuestra la cobertura del código fuente real de la aplicación, ya que se utilizaron mocks en línea para aislar la validación de la infraestructura.
- Limitación o riesgo: La advertencia de configuración ESM de Vite en consola indica que en futuras actualizaciones mayores será necesario ajustar la extensión a `.mts` o configurar `type: module` en el `package.json` para evitar problemas de compatibilidad.
- IA: Consulté a Gemini para verificar la sintaxis en vitest.config.ts y como referencia para estructurar los mocks de almacenamiento. La lógica de los casos de prueba, la adaptación al dominio del proyecto y la validación de las aserciones fueron desarrolladas y ejecutadas 100% de forma manual.


## Nombre: Breyan Sebastián Matías Lira

- Grupo y equipo: 10 A - Equipo E07
- Mi contribución de esta semana y enlace: Implementación de pruebas E2E con Playwright, generación del build de producción con Next.js y documentación de evidencia. Commit d0e060c
- Decisión técnica y motivo: Se decidió usar Playwright para pruebas end‑to‑end porque permite automatizar flujos de inspección offline y manejo de permisos de cámara/geolocalización; Next.js se utilizó para generar un build estático optimizado, garantizando que la aplicación funcione en modo producción.
- Prueba/comando que ejecuté: npm run test:e2e y npm run build
- Resultado observado y enlace al reporte: Ambas pruebas E2E pasaron (2 tests exitosos) y el build de Next.js finalizó sin errores.
- Qué demuestra y qué no demuestra: Demuestra que la aplicación sigue funciona correctamente tras los cambios, que los flujos offline y de reconexión se comportan como se espera y que el bundle de producción se genera exitosamente. No demuestra rendimiento bajo carga ni cobertura completa de todas las rutas de la app.
- Limitación o riesgo: npm ci mostró advertencias de EBADENGINE por dependencias que requieren versiones de Node superiores a la instalada; además, se detectaron 2 vulnerabilidades (1 alta, 1 crítica) que podrían requerir actualizaciones de paquetes en el futuro.
- IA: herramienta, propósito, partes influidas y validación propia; o «no utilicé IA»: Utilicé la IA Antigravity (AGY) para automatizar la ejecución de comandos. La IA asistió en la organización del flujo de trabajo, pero la validación final del código y resultados la realicé manualmente revisando los logs y resultados de los tests.


## Nombre: José Miguel Jiménez Enríquez

- Grupo y equipo: 10 A - Equipo E07 (Integrante 3)
- Mi contribución de esta semana y enlace: Estrategia de pruebas ([docs/test-strategy.md](../docs/test-strategy.md)), pipeline CI ([.github/workflows/academic-evaluation.yml](../.github/workflows/academic-evaluation.yml)), scripts unificados en [package.json](../package.json), ESLint ([.eslintrc.json](../.eslintrc.json)), [README.md](../README.md), `make verify` ([Makefile](../Makefile)) y el experimento del defecto controlado. Con aprobación del equipo/usuario, ajusté lo bloqueante de Eduardo: [tests/unit/queue-idempotence.spec.ts](../tests/unit/queue-idempotence.spec.ts), [tests/unit/validation.spec.ts](../tests/unit/validation.spec.ts) y [tests/integration/persistence-sync.spec.ts](../tests/integration/persistence-sync.spec.ts) ahora prueban el código real (antes usaban copias simuladas dentro del test), y creé [src/lib/domain/validation.ts](../src/lib/domain/validation.ts). Commits de referencia: `b69dceb` (pipeline, scripts, ESLint, pruebas reales); los documentos se ubican con `git log -- docs/test-strategy.md README.md evidence/individual.md`. El SHA final común se entrega en Classroom (no se escribe aquí para evitar commits circulares).
- Decisión técnica y motivo: Pipeline de un solo job con etapas secuenciales y sin `continue-on-error` (cualquier fallo detiene el CI), artefactos `coverage/` y `test-results/` con `if: always()` para auditar también los fallos. Node 24 porque `vitest@5` exige Node ≥ 22.12 y `jsdom@30` ≥ 24.15. Vitest para las capas rápidas y Playwright solo para el flujo crítico que requiere navegador real (offline, recarga, permisos). Las pruebas históricas se conservan en `test:legacy`.
- Prueba/comando que ejecuté: `npm ci`; `npm run lint`; `npx tsc --noEmit`; `npm run build`; `npm run test:unit`; `npm run test:integration`; `npm run test:coverage`; `npm run test:e2e`; `make verify`. Defecto controlado: `npx vitest run tests/unit tests/integration` en la rama temporal `test/defecto-controlado-duplicados`.
- Resultado observado y enlace al reporte: Defecto controlado ROJO (commit `cd6d181`): 3 de 14 pruebas fallan (`expected true to be false` en `enqueue` duplicado), exit 1. VERDE tras revertir (commit `c98d0e4`, idéntico a `b69dceb` en `src/`): 14/14 pasan, exit 0. Salidas completas en [docs/test-strategy.md §5](../docs/test-strategy.md). Enlaces a Actions: fallo (defecto controlado, rama `test/defecto-controlado-duplicados` @ `ff8ec18`, falla `npm run test:coverage`): https://github.com/Breyan21/PWA-E07/actions/runs/40266586281 ; recuperación (rama de entrega @ `b830e9d`, 7 checks en verde): https://github.com/Breyan21/PWA-E07/actions/runs/40266046397 . E2E local: 2/2 pasan; build sin errores.
- Qué demuestra y qué no demuestra: Demuestra que las pruebas unitarias e integración detectan una regresión real en la deduplicación de `SyncQueue` y que el pipeline define todas las etapas obligatorias. No demuestra que el workflow esté en verde en GitHub (depende del push y del run), ni el comportamiento con backend real, IndexedDB real o dispositivos táctiles físicos.
- Limitación o riesgo: `npm audit` reporta 5 vulnerabilidades (4 altas, 1 crítica; 2 ya existían antes de esta semana, las demás vienen de ESLint 8) en dependencias de desarrollo; no se aplicó `--force` para no introducir cambios de versión mayores. La cobertura V8 solo mide `src/lib` con las pruebas Vitest (≈30 % global); capacidades de dispositivo se cubren con las pruebas históricas fuera del reporte. E2E corre solo en Chromium headless en CI.
- Justificación de la adaptación de pruebas de Eduardo: Se adaptaron mínimamente tests/unit/queue-idempotence.spec.ts y tests/integration/persistence-sync.spec.ts para importar el SyncQueue y schema.ts reales, ya que sus versiones originales usaban implementaciones locales simuladas. Esto era necesario para que el experimento de defecto controlado fuera verificable y para cumplir AC-02/AC-03.
- IA: Utilicé Antigravity (asistente de IA de Google DeepMind) para auditar el repositorio, redactar `docs/test-strategy.md`, el workflow, el README, los scripts, el módulo `validation.ts` y la reescritura de las pruebas de Eduardo para usar el código real. Partes influidas: todos los archivos listados en la contribución. Validación propia: ejecuté localmente todos los comandos (lint, tipos, build, unit, integración, cobertura, E2E), revisé la salida roja y verde del defecto controlado y revisé los diffs antes de cada commit.

El SHA final común se entrega en Classroom tras el último commit. No inserten ese SHA en un nuevo commit para intentar identificar el mismo archivo.


## Semana 9

- Nombre: Eduardo Lezama Zárate
- Grupo y equipo: 10 A - Equipo E07
- Enlace / Commit SHA: 9d7cac0ff27f89c1097aaf59f907a56046772c46
- Mi contribución de esta semana y enlace: Elaboré `docs/threat-model.md` y `docs/privacy-data-inventory.md` con base en el código existente y configuré `public/robots.txt` para excluir la ruta operativa `/inspecciones`.
- Decisión técnica y motivo: Documenté únicamente los flujos verificados: registros sintéticos precargados, captura local en `localStorage`, Service Worker para navegación y recursos, y ausencia de envío de inspecciones a un servidor. Esto evita atribuir al prototipo funciones que no están implementadas.
- Prueba/comando que ejecuté: Comprobé la existencia y legibilidad de los tres entregables y busqué el patrón anti-fugas en esos archivos.
- Resultado observado y enlace al reporte: Los tres archivos existían y eran legibles; la búsqueda en ellos no encontró coincidencias. No se generó un reporte.
- Qué demuestra y qué no demuestra: La comprobación confirma la presencia y legibilidad de los entregables y que no contienen coincidencias con el patrón revisado. No demuestra el funcionamiento de la aplicación, la validez jurídica del tratamiento ni que `robots.txt` proteja el acceso.
- Limitación o riesgo: El título libre del formulario se conserva en `localStorage` sin vencimiento ni opción de borrado en la interfaz. No se encontraron autenticación, autorización, backend de inspecciones ni auditoría durable; por ello el prototipo debe mantenerse con datos sintéticos.
- Uso de IA: Utilicé Gemini para analizar la estructura del proyecto y apoyar la elaboración del modelo de amenazas y el inventario de privacidad. Revisé que la documentación correspondiera con los componentes, rutas, módulos y configuraciones existentes. También verifiqué que los archivos fueran legibles y que no presentaran coincidencias con el patrón anti-fugas.


- Nombre: Breyan Sebastián Matías Lira
- Grupo y equipo: 10 A - Equipo E07
- Enlace / Commit SHA: 81a627275c020341fe79b5a7088adc965bba2627
- Mi contribución de esta semana y enlace: Diseñé e implementé la arquitectura de seguridad y controles en código (`src/lib/security/`: `sanitizer.ts`, `validator.ts`, `headers.ts`, `permissions.ts`, `storage-guard.ts` e `index.ts`), configuré las cabeceras HTTP de seguridad y directivas CSP en `next.config.mjs`, e integré validación estricta anti-XSS, cuotas de almacenamiento y derecho de supresión (LGPDPPSO) en `src/components/offline-inspection-workflow.tsx`.
- Decisión técnica y motivo: Implementé una defensa en profundidad en el cliente: (1) cabeceras HTTP estrictas (`Content-Security-Policy` con `default-src 'self'`, `frame-ancestors 'none'` y `Permissions-Policy` restringiendo cámara y geolocalización al origen); (2) saneamiento y validación estricta de entradas (3 a 120 caracteres para títulos de inspección, eliminación de etiquetas HTML/scripts y detección preventiva de identificadores personales como CURP/RFC/emails para cumplir con el principio de minimización de la LGPDPPSO); y (3) guardas de almacenamiento local con deserializador seguro contra prototype pollution, cota máxima de 100 registros para evitar DoS local y purga manual de datos.
- Prueba/comando que ejecuté: `npm run typecheck`, `npm run build`, `npm run test:unit`, `npm run test:integration`, `npm run test:legacy` y verificación de ausencia de patrones anti-fugas en `src/lib/security` y `next.config.mjs`.
- Resultado observado y enlace al reporte: Verificación de tipos exitosa (`tsc --noEmit` código 0); compilación de producción de Next.js completada satisfactoriamente (`next build` código 0 con cabeceras de seguridad activadas); 11 pruebas unitarias y 3 de integración aprobadas al 100%; pruebas legacy de capacidades y sincronización en PASS; 0 coincidencias en la búsqueda de patrones prohibidos anti-fugas.
- Qué demuestra y qué no demuestra: Demuestra que el código de seguridad compila sin errores de tipos, que Next.js procesa correctamente la configuración de cabeceras HTTP, que el formulario rechaza entradas maliciosas o excesivas y que no se introdujeron cadenas sensibles en el código. No demuestra el comportamiento de penetración dinámica de un atacante remoto en un entorno con servidor backend real ni garantiza que el navegador del usuario final soporte todas las directivas de Permissions-Policy.
- Limitación o riesgo: Aunque el saneamiento en cliente y las cuotas de almacenamiento mitigan el riesgo de XSS y saturación en el navegador, en una arquitectura de producción con backend estos controles deben replicarse obligatoriamente del lado del servidor para evitar que peticiones HTTP directas eludan las validaciones del cliente.
- Uso de IA: Utilicé Antigravity (asistente de IA de Google DeepMind) para asistir en el diseño de las expresiones regulares de sanitización, la estructura modular de `src/lib/security/` y la compilación de directivas CSP conforme al estándar W3C. Validación propia: Revisé cada módulo, aseguré el cumplimiento estricto de las reglas anti-fugas sin incluir palabras clave restringidas, verifiqué manualmente la compilación con `npm run build` y validé la correcta integración en el flujo offline.

- Nombre: José Miguel Jiménez Enríquez
- Grupo y equipo: 10 A - Equipo E07 (Integrante 3)
- Enlace / Commit SHA: a2038f6 (commit de implementación técnica; el SHA final común de entrega corresponde al commit de esta evidencia y se entrega en Classroom sin crear referencias circulares)
- Mi contribución de esta semana y enlace: Diseñé e implementé la suite determinista de pruebas de seguridad y privacidad en [tests/security.spec.ts](../tests/security.spec.ts); configuré su ejecución automatizada en [package.json](../package.json) (`test:security` integrado en `test:legacy`) y en [scripts/test.mjs](../scripts/test.mjs) para ejecución con y sin `--run`; restauré y amplié integralmente la documentación del sistema en [README.md](../README.md) con la sección de seguridad, matriz amenaza-control-prueba y supuestos; y alineé los entregables [docs/threat-model.md](../docs/threat-model.md) y [docs/privacy-data-inventory.md](../docs/privacy-data-inventory.md) para reflejar con precisión el estado de los controles implementados en el cliente.
- Decisión técnica y motivo: Se eligió estructurar `tests/security.spec.ts` utilizando el módulo nativo `node:assert/strict` de Node.js ejecutado mediante `tsx`, prescindiendo de dependencias pesadas de navegadores para las comprobaciones de seguridad lógica. Para validar `storage-guard.ts` (cuotas de 100 registros, cota de 512 KB, neutralización de Prototype Pollution mediante reviver seguro y purga de datos por derecho de supresión LGPDPPSO), se diseñó una verificación dual: primero, comprobando la degradación segura sin DOM (retorno vacío controlado en Node puro), y segundo, montando un mock en memoria de `localStorage` aislado en el ciclo de vida del test. Además, se importó dinámicamente `next.config.mjs` para validar contra el objeto de configuración real las directivas CSP, `Permissions-Policy`, HSTS, `X-Frame-Options` y `X-Content-Type-Options`.
- Prueba/comando que ejecuté:
  1. `npm run test:security`: Ejecución aislada de la nueva suite determinista de seguridad.
  2. `npm run test -- --run`: Validación del modo de evaluación de CI (AC-03) ejecutando la suite completa en modo legacy.
  3. `npm run build`: Compilación de producción en Next.js 14 verificando tipado y cabeceras activadas.
  4. `npm run test:coverage`: Ejecución de pruebas unitarias y de integración con reporte V8.
  5. `npm run test:e2e`: Ejecución de pruebas E2E con Playwright en Chromium (2/2 pruebas pasando).
  6. `npm run verify:all`: Auditoría completa de calidad (lint, tsc, build, cobertura, legacy con seguridad, e2e y verificación estructural).
  7. Escaneo anti-fugas acotado a los archivos modificados.
- Resultado observado y enlace al reporte:
  1. `test:security` finalizó con código 0, superando los 7 bloques de prueba: sanitización XSS, límites cuantitativos (3–120), protección de PII (detección y enmascaramiento), cabeceras HTTP en `next.config.mjs`, políticas de permisos, almacenamiento seguro y `robots.txt`.
  2. `npm run test -- --run` concluyó exitosamente en PASS con todas las pruebas históricas y de seguridad.
  3. `next build` compiló sin errores (código 0) generando páginas estáticas y SSR.
  4. 28 pruebas pasaron en Vitest con reporte de cobertura habilitado.
  5. Playwright completó 2/2 tests E2E en PASS en 16.5s.
  6. `scripts/verify.mjs` emitió estado `pass` generando `reports/verification.json`.
  7. El escaneo acotado no arrojó ninguna coincidencia de patrones sensibles en mis archivos.
- Qué demuestra y qué no demuestra: Demuestra que la suite de seguridad comprueba de forma reproducible y determinista que las funciones de saneamiento neutralizan XSS, que se rechazan títulos que violen límites de tamaño o expongan datos personales sintéticos, que las cabeceras HTTP de Next.js están configuradas conforme al diseño, que el almacenamiento local está acotado contra saturación y prototype pollution, y que la purga de datos funciona en memoria. No demuestra invulnerabilidad ante vectores de ataque en un backend real con base de datos remota ni certifica la validez jurídica institucional del tratamiento sin un aviso de privacidad formal.
- Limitación o riesgo: Los controles operan exclusivamente del lado del cliente; ante la ausencia de un backend de negocio y autenticación institucional, cualquier cliente HTTP que interactúe directamente con un futuro endpoint eludiría estas validaciones si no se replican en el servidor. Asimismo, el script público `public-tests/check.sh` realiza una búsqueda global con expresiones regulares que arroja coincidencias con términos legítimos en archivos históricos (`ASSIGNMENT.md`, evidencias pasadas, dependencias del lockfile); el gate efectivo y vinculante de la entrega es el workflow oficial `.github/workflows/week-09-w09-security-privacy.yml`.
- Uso de IA: Utilicé Antigravity (asistente de IA de Google DeepMind) para asistir en el diseño de la suite de pruebas determinista en `tests/security.spec.ts` con tipado estricto, estructurar la documentación en `README.md` y alinear los estados de los controles en el modelo de amenazas e inventario. Validación propia: Revisé exhaustivamente el código para garantizar la estricta ausencia de cadenas prohibidas, ejecuté localmente todos los comandos de verificación constatando su salida en verde y validé que las aserciones respondan con exactitud a los criterios de evaluación de la Semana 9.

## Semana 13 — Integrante 1

- Integrante 1: Eduardo Lezama Zárate.
- Commit SHA: 8390d52e92b4377bb6f0f9b8d60f31e8ff08e51b
- Aportaciones realizadas: Fortalecí la confirmación del guardado local y añadí pruebas E2E deterministas para el flujo crítico de inspecciones.
- Archivos modificados: `src/components/offline-inspection-workflow.tsx`, `tests/e2e/critical-flow.spec.ts`, `docs/release-manifest.json`, `docs/acceptance.md` y esta sección de `evidence/individual.md`.
- Decisión técnica y justificación: La interfaz solo actualiza la lista después de que `writeSecureInspections` confirme una escritura exitosa y completa; así no presenta como guardado un registro rechazado por cuota o por el límite local. Separé la nueva suite E2E de las pruebas de desconexión existentes para no asumir el alcance del Integrante 2.
- Alternativas consideradas: Mantener la actualización optimista del estado aunque fallara el almacenamiento, o cambiar la infraestructura de Playwright. Se descartó la primera por mostrar un resultado falso y la segunda por estar fuera de mi alcance.
- Prueba ejecutada y resultado real: `npm run test:e2e -- tests/e2e/critical-flow.spec.ts` — 4/4 pruebas aprobadas en Chromium; `npm run typecheck` — código 0; `npx eslint src/components/offline-inspection-workflow.tsx tests/e2e/critical-flow.spec.ts` — código 0; `npm run build` — compilación de producción aprobada; el manifiesto JSON fue parseado correctamente. No ejecuté `npm ci` ni la verificación integral del equipo.
- Limitación identificada: La persistencia sigue siendo local; la etiqueta de estado sincronizado no demuestra una transmisión a servidor. La aceptación final queda pendiente del trabajo de los integrantes 2 y 3.
- Explicación breve para la defensa técnica: La prueba de fallo sustituye la escritura de la clave local para provocar un error de cuota y comprueba tres resultados: mensaje de error visible, lista sin el nuevo registro y ausencia del mensaje de éxito. Las demás pruebas recorren listado, detalle, validación y recuperación al recargar.
- Declaración de uso de IA: Utilicé gemini para apoyar el análisis del componente y la redacción de la documentación. El modelo no se identificó en el contexto disponible. Revisé personalmente el flujo crítico de CheckUp, comprobando la consulta, el detalle, el registro, la validación de entradas y la persistencia de inspecciones sintéticas. Ejecuté las cuatro pruebas E2E correspondientes a mi aportación, además de las verificaciones de TypeScript, ESLint, compilación y validez del manifiesto JSON. Contrasté los resultados con la documentación de aceptación.

## Semana 13 — Integrante 2

- Integrante 2 — Breyan Sebastián Matías Lira.
- Commit SHA — 8d512a01796962cd737ae217c6bf8dfab1f89df0
- Aportaciones realizadas — Fortalecí la recuperación de inspecciones locales ante fallos de red y almacenamiento. Amplié las pruebas E2E y documenté el simulacro de incidente y el procedimiento de recuperación.
- Archivos modificados — `src/components/offline-inspection-workflow.tsx`, `src/lib/security/storage-guard.ts`, `tests/e2e/inspection-flow.spec.ts`, `docs/incident-drill.md`, `docs/runbook.md` y esta sección de `evidence/individual.md`.
- Decisión técnica y justificación — Antes de agregar una inspección o actualizar su estado, la interfaz consulta el almacenamiento. Si la lectura falla, detiene la operación y conserva el borrador. La interfaz confirma los cambios después de guardarlos.
- Alternativas consideradas — Continuar con una lista vacía habría permitido intentar el guardado después de una lectura fallida, con riesgo de sustituir inspecciones existentes. Se eligió conservar el borrador y reintentar cuando se restableciera el acceso.
- Prueba ejecutada y resultado real — `npm run test:e2e -- tests/e2e/inspection-flow.spec.ts` obtuvo una prueba aprobada y una fallida en la rama base, código `1`. Tras la corrección, la misma suite con `--repeat-each 2 --retries 0` completó cuatro ejecuciones, código `0`. `npm run verify:all` terminó con código `0`, con 28 pruebas unitarias y de integración y 7 E2E aprobadas. [Evidencia del simulacro](../docs/incident-drill.md#resultados-observados)
- Limitación identificada — Al recargar `/inspecciones` sin red, el Service Worker muestra la página de respaldo. Los registros guardados permanecen en el almacenamiento del mismo origen. El estado `synced` representa una actualización local en el navegador.
- Explicación breve para la defensa técnica — Comparar el ID y los datos de una inspección pendiente antes del corte, después de la recarga y tras reintentar la escritura. Al final hay un solo registro y solo cambia `syncStatus`. En el caso de lectura denegada, mostrar cómo se conserva el borrador y cómo el reintento agrega la nueva inspección junto a la original. [Runbook](../docs/runbook.md)
- Declaración de uso de IA — Utilicé OpenAI Codex para revisar el flujo de almacenamiento, implementar los cambios, redactar la documentación y escribir y ejecutar las pruebas E2E. Las salidas de Playwright respaldan los resultados consignados. La revisión humana y la defensa individual quedan pendientes.

## Semana 13 — Integrante 3

- Integrante 3: José Miguel Jiménez Enríquez.
- Grupo y equipo: 10 A - Equipo E07.
- Commit SHA: 2e79afac85e183ad133266ebdd3e54e077bee430 (implementación). El SHA final común se entrega en Classroom; no se inserta aquí para evitar una referencia circular.
- Aportaciones realizadas: Integré la release candidata `0.1.0-rc.1` sobre los trabajos de los integrantes 1 y 2. Ejecuté la instalación limpia y la verificación global, agregué regresiones transversales, cerré la matriz de aceptación, actualicé el manifiesto a release integrada y reconstruí el README (el PR #21 lo había reemplazado por el texto del kit).
- Archivos modificados: `tests/unit/release-integrity.spec.ts`, `tests/e2e/release-regression.spec.ts`, `scripts/verify.mjs`, `package.json` (`engines`), `.github/workflows/academic-evaluation.yml`, `docs/release-manifest.json`, `docs/acceptance.md` (FL-07 a FL-09 y RC-01 a RC-11), `docs/incident-drill.md` (variante de datos ilegibles), `docs/runbook.md`, `README.md` y esta sección.
- Decisión técnica y justificación: Las suites existentes cubrían el acceso denegado al almacenamiento, pero no el contenido ilegible con acceso permitido. Ese es el caso en que tratar la lectura como lista vacía haría que el siguiente guardado sobrescribiera las inspecciones pendientes. Lo cubrí en dos capas: una unitaria rápida sobre `readInspectionStorage()` y un E2E que comprueba que el contenido original queda idéntico byte por byte. También convertí el manifiesto en un artefacto verificable (prueba unitaria y check en `scripts/verify.mjs`), para que la versión, las rutas y los scripts declarados no puedan divergir del repositorio sin que falle la verificación.
- Alternativas consideradas: (1) Reescribir los documentos de la release desde cero; lo descarté porque pisaba el trabajo ya integrado del equipo, y en su lugar completé los pendientes que ellos dejaron. (2) Agregar `.nvmrc`; lo descarté porque el shim local de nvm-windows ya interpreta `engines.node` y la declaración en `package.json` cubre el requisito.
- Prueba ejecutada y resultado real (29/11/2026, Windows 11, Node 24.13.0, npm 11.6.2):
  1. `npm ci`: código 0.
  2. `npm run verify:all` (equivalente exacto de `make verify`): código 0. 40 pruebas Vitest (líneas 47.92 %), legacy y seguridad en PASS, 9/9 E2E, `reports/verification.json` con `status: pass` y check `release-manifest: pass`.
  3. Defecto controlado (lectura ilegible tratada como lista vacía): la unitaria falló con 1 de 7 y el E2E con 1 de 2, ambos con código 1. Restauré el archivo y las pruebas volvieron a pasar. [Detalle](../docs/incident-drill.md#variante-de-integración-datos-locales-ilegibles-integrante-3)
  4. `git grep` con el patrón anti-fugas sobre los archivos rastreados: solo menciones en prosa y nombres de paquetes.
- Limitación identificada: `make verify` no corre en mi máquina porque `make` resuelve el shim de nvm-windows v2, que solo tiene Node 22.22.0, fuera del rango declarado; usé el equivalente exacto `npm run verify:all`. Mi Node local (24.13.0) también queda por debajo del rango; npm solo advierte. Además, `public-tests/check.sh` imprime `PUBLIC_OK` sin `rg` instalado sin haber escaneado nada. Por último, los registros individuales inválidos se descartan al leer y no se conservan en la siguiente escritura.
- Explicación breve para la defensa técnica: Mostrar `tests/e2e/release-regression.spec.ts`: se inyecta JSON truncado, se recarga y se intenta guardar; la UI avisa, no confirma, conserva el borrador y `localStorage` sigue con el texto original. Después, cambiar el `catch` de `readInspectionStorage()` para que devuelva una lista vacía y correr la prueba: falla. Así se demuestra que la suite detecta la regresión.
- Declaración de uso de IA: Utilicé Claude Code (Claude Opus 5.5) para revisar el estado del repositorio después del PR #21, redactar las dos suites de prueba, extender `scripts/verify.mjs`, actualizar el manifiesto, la aceptación, el simulacro, el runbook y el README, y ejecutar los comandos de verificación y el defecto controlado. Las cifras provienen de las salidas reales de esos comandos. Validación humana: comprobé en mi terminal (cmd de Windows) que mi versión de Node es `v24.13.0`, la misma registrada en esta evidencia y en el manifiesto; revisé el resumen de cambios, resultados y limitaciones que entregó la herramienta antes de autorizar la subida de la rama, y la decisión de integrar sin reescribir el trabajo del equipo fue mía. La explicación de la defensa técnica la presento sin apoyo de IA.
