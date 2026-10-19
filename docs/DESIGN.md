# Poken Hunters · diseño y arquitectura

## Dirección

Una expedición breve con principio y final claros: descubrir el terreno, encender las balizas, despertar al guardián y volver. Se combina la accesibilidad del combate automático de PokéSurvivor con objetivos de exploración y captura de compañeros. El control de posición, la elección de ventajas y el uso de esquiva y habilidad constituyen las decisiones principales.

El campamento usa papel cálido, verde de campo y terracota, con una interfaz inspirada en un cuaderno de explorador. Los sprites de Mundo Misterioso conservan sus ocho direcciones sobre un escenario original de árboles, senderos, agua, obeliscos y ruinas dibujados en Canvas. El minimapa y la flecha evitan depender de texto durante el combate.

## Código

- `src/data.js`: biomas, especies de encuentro, ventajas, mejoras, tipos y nombres de movimientos.
- `src/core.js`: simulación pura. RNG con semilla, generación de mapas, colisiones, oleadas, habilidades, captura, progresión y objetivos. No depende del DOM, red ni reloj real.
- `src/render.js`: renderizado Canvas, atlas de sprites, retratos, texturas almacenadas en memoria, escenarios y minimapa. Se dibuja en profundidad por coordenada Y.
- `src/audio.js`: melodía y efectos originales con osciladores Web Audio. Se inicia tras una interacción y respeta silencio.
- `src/app.js`: interfaz, accesibilidad de diálogos, controles de teclado y puntero, persistencia, exportación, importación y bucle de juego.
- `src/sprite-data.js`: selección de metadatos y datos de Pokédex derivados de la base original.
- `sw.js` y `assets/cache-list.js`: caché completa con versión derivada del contenido de los archivos.

Los archivos son scripts clásicos para que abrir `index.html` directamente siga funcionando. El espacio global `H` contiene el modelo y los servicios. `H.app` ofrece acceso de inspección al estado; el guardado se devuelve como copia.

## Estados de una expedición

`running → choice → running`, `running ↔ paused` y `running → ended`.

Tres balizas activas crean exactamente un guardián. Su derrota registra la especie y crea un portal. Dos segundos dentro del portal producen victoria. Cero PS, retirada o siete minutos producen fin sin victoria. El fin es idempotente: no puede repetir recompensas mediante una segunda llamada.

Los Pokémon normales tienen una posibilidad de quedar aturdidos al ser derrotados. Los shiny siempre quedan aturdidos. Una captura se completa si hay una Poké Ball, no hay enfriamiento y existe un objetivo aturdido a menos de 230 unidades. Las capturas se guardan al ocurrir, incluso si se cierra la partida antes de volver.

El daño considera el tipo principal del atacante y del defensor con multiplicadores suavizados para un juego de acción. No reproduce todas las reglas del combate por turnos de los juegos oficiales. La tabla de ventajas implementada está en `core.js`.

## Rendimiento y entrada

La simulación limita el paso temporal a 50 ms, los enemigos ordinarios a 65, los proyectiles aliados a 180, las partículas a 240 y los objetos recogibles a 200. Las hojas de sprites y las texturas se reutilizan. El HUD se actualiza a 10 Hz y el DPR del lienzo se limita a 1,65.

El movimiento diagonal se normaliza. Las colisiones se resuelven por eje para deslizarse alrededor de obstáculos. El joystick usa Pointer Events, captura de puntero y limpieza al soltar, cancelar, perder el foco o cambiar de orientación. Los botones permiten entrada simultánea con el joystick en dispositivos táctiles. El desenfoque o cambio de pestaña pausa la simulación.

El modo de movimiento reducido elimina partículas ambientales y anima la vista previa con menos frecuencia. Los avisos de daño del guardián se conservan porque indican dónde es peligroso permanecer.

## Alcance de esta versión

La partida es local y de un solo jugador. Los acompañantes los controla el juego. No hay servidores de cuentas, multijugador ni sincronización en la nube. La transferencia entre dispositivos utiliza la exportación JSON. La aplicación web instalable requiere un alojamiento HTTPS; el repositorio puede servirse en cualquier hosting estático.
