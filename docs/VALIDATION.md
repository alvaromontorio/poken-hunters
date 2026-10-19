# Validación · revisión 2: pixel art y hordas

Fecha: 20 de octubre de 2026.

## Pruebas automáticas

`npm test`: **21 pruebas superadas**, sin fallos. Cubren movimiento, límites, tipos y críticos, captura y consumo de Poké Balls, validación del guardado, pausa, progresión, evolución, obtención de especies y regresiones de la simulación base.

Las ocho pruebas específicas del modo activo comprueban: inicio sin balizas ni extracción; los tres jefes temporizados y victoria inmediata al vencer al último en cada bioma; derrota al agotar el tiempo; bloqueo del siguiente jefe mientras vive el anterior; selección válida de las tres mejoras nuevas; curación por absorción sin duplicación; alcance correcto del anillo de fuego; y cobertura de árboles y rocas frente a proyectiles enemigos.

`node tools/check.cjs`: scripts válidos, 79 especies, 158 hojas obligatorias Idle/Walk y **817 entradas de caché** verificadas. También se incluyen animaciones de ataque y variantes shiny.

`tools/balance.cjs` simula partidas con navegación, recogida de experiencia, capturas, selección de mejoras, movimiento alrededor de jefes y esquiva de peligros. No aplica daño forzado al jefe ni invulnerabilidad ilimitada al jugador. Las simulaciones verificaron victorias en los tres mapas: Bosque Alba en 256 s sin mejoras de campamento; Caldera Carmesí en 243 s con mejoras 3/3/2; y Santuario Lunar en 247 s con mejoras 5/5/2. La última comprobación verifica también la cobertura de árboles frente a disparos. Los resultados de un bot no equivalen a pruebas de equilibrio con jugadores humanos.

## Navegador y móvil

Se ha comprobado el menú nuevo, su escenario GBA animado, el inicio del modo de hordas y el contador de oleadas/jefes. Se han comprobado los viewports de 390 × 844, 360 × 740 y 844 × 390 mediante el iframe de prueba, además de la presentación de escritorio. Se verificaron teclado, arrastre de joystick, esquiva, habilidad, pausa y continuación. En una partida móvil se capturó un Ekans desde el botón: el contador pasó a una captura, se consumió una Poké Ball, se unió como acompañante y apareció posteriormente la elección de mejora al subir de nivel.

Son comprobaciones de navegador con viewports móviles; no se ha probado físicamente un dispositivo iOS o Android ni dos dedos simultáneos en hardware. Las capturas de la revisión 2 se incluyen en `docs/screenshots/v2-*`.

## Sin conexión

La comprobación utiliza un servidor de prueba independiente. Tras esperar a LISTO SIN RED se detiene el proceso del servidor, se recarga la aplicación y se inicia una partida desde la caché. El servidor de vista previa principal permanece disponible. Se verifican tanto las hojas de Pokémon como los nuevos tiles y scripts del modo de hordas.

## Original

El juego original conserva el commit `5d209c45703d69a14701752598399c43cc460e08`, remotos y listado de archivos pendientes que tenía antes del trabajo. Todo el desarrollo se encuentra en el repositorio independiente `alvaromontorio/poken-hunters`.
