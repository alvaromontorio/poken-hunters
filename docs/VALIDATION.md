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


## Revisión 2.0.1 — rendimiento y recortes

Se corrigen los índices de los seis metatiles del árbol: copa, centro y tronco completos. Se elimina el uso accidental de un tejado en el agua y el centro Pokémon se ensambla como objeto con profundidad. La transparencia se calcula desde el borde del árbol, conservando los colores del interior. Los personajes se dibujan a escala entera, tienen animaciones relativas a cada cambio de estado y usan Idle mientras carga otra hoja; los ataques a distancia usan Shoot. Los retratos se contienen dentro de su caja. Los árboles próximos que tapan al jugador se vuelven translúcidos.

El terreno se prepara una vez por mundo en una superficie de 1152 × 1152 píxeles. Cada fotograma copia sólo la parte visible. Se eliminan los desenfoques por proyectil, la generación continua de partículas orbitales y la carga anticipada de las 79 hojas Idle al abrir el juego. Las colisiones estáticas usan celdas; los enemigos se separan para evitar amontonarse dentro del mismo cuerpo. La simulación avanza a 60 pasos/segundo con interpolación al dibujar y recuperación limitada de fotogramas lentos. Pausa y menús reducen sus redibujados. La instalación offline limita la concurrencia a seis archivos.

**25 pruebas superadas.** Se añadieron comprobaciones del reloj a 20/30/60/144 Hz, colisiones por celdas frente a búsqueda exhaustiva, separación de enemigos y daño orbital sin acumulación de partículas. `node tools/check.cjs` comprueba dimensiones y número de fotogramas en **790 hojas normales y shiny**, además de sintaxis y manifiesto offline.

Se verificaron en navegador: movimiento con teclado, habilidad, captura de Treecko, acompañante, dos subidas de nivel y llegada del primer Scyther; HUD a 390 × 844, 595 × 644 y 844 × 390. La imagen `screenshots/v2-1-combate.png` muestra la partida al minuto 1:03. La revisión conserva los límites de la validación móvil indicada arriba: viewports de navegador, sin prueba física de teléfonos.

### Medición reproducible

`tools/performance.html` ejecuta una escena de semilla 42 con 65 enemigos, orbitales y anillos de fuego. Descarta los tres primeros segundos y recoge diez segundos de muestras. Expone FPS de requestAnimationFrame y percentiles 95 de tiempo de simulación y dibujo. No usa el guardado ni modifica partidas.

| Captura local en navegador, 1280 × 720 | Inicial | Revisión final |
| --- | ---: | ---: |
| Dibujo p95 | 3,70 ms | 1,20 ms |
| Simulación p95 | 0,60 ms | 0,40 ms |
| Intervalo entre fotogramas p95 | 22,20 ms | 11,20 ms |
| RAF medio observado | 84 FPS | 90 FPS |

Son observaciones locales, no una garantía de FPS en otros equipos. Los fotogramas están afectados por la actividad del navegador y el sistema; la separación de enemigos también cambia el resultado visual de la escena. Las mediciones intermedias fluctuaron al abrir otras pruebas. La mejora de dibujo procede de la caché del terreno y la eliminación de efectos costosos; no se ha simulado un móvil lento por hardware.

También se repitió la prueba offline de 2.0.1 en el puerto aislado 8793: instalación hasta LISTO SIN RED, apagado de ese servidor, recarga, inicio de partida con líder y dos acompañantes y activación de la habilidad. Terreno, árboles, retratos y animaciones se cargaron desde la caché; el servidor principal de 8787 permaneció activo.
