# Validación · primera versión

Fecha: 20 de octubre de 2026.

## Pruebas automáticas

`node --test tests/core.test.cjs`: **13 pruebas superadas**, sin fallos.

Cubren validación del guardado; generación reproducible y acceso a los objetivos; movimiento diagonal y límites; tipos y críticos; captura, distancia y consumo de Poké Balls; esquiva e invulnerabilidad; pausa de las elecciones de nivel; evolución; los tres ciclos baliza → guardián → extracción; pausa; eventos, límites de población y fin por tiempo; disponibilidad de sprites; y obtención de todas las especies de la Pokédex.

`node tools/check.cjs`: sintaxis de todos los scripts de `src`, 79 especies válidas, 158 hojas obligatorias Idle/Walk y **807 entradas** de la caché verificadas. El paquete incluye además las animaciones de ataque y variantes shiny disponibles.

`node tools/balance.cjs`: simulaciones de partidas completas con navegación alrededor de obstáculos, combate automático, captura, habilidad y evasión de peligros. No se fuerza daño al guardián ni se da invulnerabilidad al jugador.

| Bioma | Configuración | Resultado | Tiempo de simulación |
|---|---|---|---|
| Bosque Alba | Pikachu, Squirtle y Bulbasaur; sin mejoras de campamento | Victoria | 49 s |
| Caldera Carmesí | Squirtle con Pikachu y Charmander; mejoras 3/3/2 | Victoria | 38 s |
| Santuario Lunar | Riolu con Pikachu y Charmander; mejoras 3/3/2 | Victoria | 117 s |

Una comprobación adicional con los seis líderes iniciales completó Bosque Alba con cada uno, sin mejoras permanentes, entre 42 y 57 segundos de simulación. Estas pruebas comprueban que los recorridos y combates son posibles; no representan tiempos esperados de una persona explorando por primera vez ni sustituyen pruebas con jugadores.

## Navegador

Se han realizado comprobaciones interactivas en el navegador de Codex:

- Menú, Pokédex, ficha de especie, elección de líder y persistencia después de recargar.
- Inicio, movimiento con teclado, ataque automático, esquiva, habilidad, pausa, continuación, retirada y pantalla de recompensas.
- Cambio entre tamaños móviles de **390 × 844**, **360 × 740** y **844 × 390** mediante un iframe con viewport independiente. HUD, minimapa, controles y diálogos dentro de los límites de la pantalla.
- Arrastre de puntero para el joystick, liberación del puntero y botones de habilidad y esquiva.
- Pausa al perder foco o cambiar el tamaño durante las comprobaciones.

Son pruebas de navegador en escritorio con viewports móviles; no se ha probado físicamente un teléfono iOS o Android ni la interacción multitáctil con dos dedos en hardware.

## Sin conexión

La versión final se cargó en un servidor de prueba independiente y se esperó a **LISTO SIN RED**. Después se detuvo completamente ese servidor. Se recargó el juego, se conservó el líder elegido y se inició y movió una nueva partida con sus tres Pokémon desde la caché. El servidor principal de vista previa permaneció activo.

## Conservación del original

El repositorio original conserva el commit `5d209c45703d69a14701752598399c43cc460e08`, sus remotos y el mismo listado de archivos sin seguimiento que mostraba antes del trabajo. No se ha copiado su directorio `.git`, backend, Firebase ni información de cuentas al repositorio nuevo.

## Capturas

Las capturas se obtuvieron del navegador durante la revisión:

- [Campamento](screenshots/campamento.png)
- [Combate en escritorio](screenshots/combate-escritorio.png)
- [Móvil vertical](screenshots/mobile-portrait.png)
- [Móvil horizontal](screenshots/mobile-landscape.png)
