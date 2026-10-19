# Diseño · revisión 2

La experiencia principal es supervivencia por hordas, siguiendo la preferencia del usuario por el género del juego original. No hay objetivos de activación de balizas ni extracción. El jugador mueve al líder; hasta dos acompañantes lo siguen y atacan. Tres jefes marcan la progresión de una partida de hasta seis minutos.

## Arte

El mapa usa un atlas de 640 metatiles GBA de 16 × 16, reconstruido a partir de los tiles, paletas y definiciones de Pokémon FireRed. La procedencia se conserva en `assets/terrain/README.md`. Árboles y edificios se ensamblan con los metatiles. Las orillas se dibujan por celdas de 16 unidades. Caldera y Santuario usan transformaciones de paleta aplicadas solo al terreno y vegetación.

Los cofres, rocas y fuentes usan helpers de pixel art de la base original, aislados en `src/base-art.js` y con sus avisos conservados. Los Pokémon mantienen las hojas de SpriteCollab. `src/pixel-world.js` dibuja a la mitad de la resolución CSS, con ampliación sin suavizado, para que escenario, sprites, proyectiles y partículas compartan una escala de píxel coherente.

La interfaz en `src/pixel-ui.css` usa Pixelify, marcos de juego, botones biselados, paneles de equipo y una portada dentro del propio escenario. Sustituye la primera dirección de cuaderno y formas vectoriales.

## Simulación

`src/core.js` contiene las bases puras: movimiento, tipos, colisiones, captura, proyectiles, experiencia, guardado y generación del mundo. `src/survival.js` añade el modo activo de hordas, elimina las balizas, introduce oleadas y tres jefes temporizados, y termina la victoria al derrotar al último. La clase base de expedición se mantiene como implementación interna y con pruebas de regresión; no es un modo visible del producto.

`src/data.js` define regiones, mejoras, especies y ataques. `src/render.js` contiene sprites, retratos, partículas y minimapa; `src/pixel-world.js` reemplaza el terreno y el renderizado con la dirección de pixel art. `src/app.js` coordina UI, entrada, audio, guardado y exportación. `src/audio.js` sintetiza música y efectos sin grabaciones externas.

Las mejoras de cuchillas orbitales y anillos de fuego crean ataques automáticos adicionales. Absorber cura al derrotar enemigos. El arma principal gana proyectiles con el nivel. Los jefes se suceden: el siguiente no aparece si el anterior sigue vivo.

## Entrada, rendimiento y persistencia

El paso temporal está limitado a 50 ms. La simulación limita enemigos, disparos, partículas y objetos recogibles; el HUD se actualiza a 10 Hz. Se reutilizan imágenes, texturas y retratos. La entrada diagonal se normaliza. Pointer Events permite arrastrar el joystick y usar los botones en paralelo. Se limpia la entrada al soltar, cancelar, perder foco o cambiar de orientación.

El guardado conserva la clave `poken-hunters.save.v1`, independiente del original. Capturas y cambios permanentes se guardan al ocurrir. Los diálogos retienen el foco y permiten teclado. El modo de movimiento reducido elimina partículas ambientales y anima menos la portada.

El juego funciona como archivos locales o sitio estático. La caché sin conexión incluye todos los recursos. Su versión depende del contenido, con saltos de línea normalizados para que Windows y Linux generen el mismo identificador. El service worker busca código actual en línea y usa la caché cuando falta red.
