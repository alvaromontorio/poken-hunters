# Créditos · Poken Hunters

## Código y revisión de diseño

Motor de simulación, modo de hordas, interfaz de juego, progresión, controles, icono de aplicación y sonido sintetizado: creados para Poken Hunters a petición de Álvaro Montorio, octubre de 2026.

La revisión 2 cambia la primera propuesta de expediciones por acción y hordas, y sustituye los escenarios vectoriales por pixel art. La música y efectos se sintetizan en el dispositivo mediante Web Audio, sin grabaciones ni solicitudes de audio externas.

## Recursos de la base

- Referencia: [PokéSurvivor de JPTER78](https://github.com/JPTER78/pokesurvivor) y [Monti Edition](https://github.com/alvaromontorio/pokesurvivor-monti-edition).
- 79 especies seleccionadas de los sprites locales de PMDCollab / SpriteCollab, con animaciones normales y shiny. La atribución original completa se conserva en [CREDITS.md](CREDITS.md).
- Metadatos de animación derivados de `sprites-meta.js`; nombres y tipos, de `pokedex.js`, originalmente obtenidos de PokeAPI.
- Funciones de dibujo de pixel art derivadas de `js/world/tiles.js`, aisladas en `src/base-art.js`, para cofres, fuentes y rocas.
- Pixelify Sans y su licencia SIL OFL, incluidas en `assets/fonts/`.

Required Notice: Copyright 2026 JPTER78 (https://github.com/JPTER78/pokesurvivor)

No se reutilizan cuentas, servicios Firebase, guardados, red ni configuración de despliegue del juego original.

## Terreno GBA

Tiles, paletas y metatiles de Pokémon FireRed / LeafGreen, organizados por el proyecto [pret/pokefirered](https://github.com/pret/pokefirered/tree/master/data/tilesets/primary/general). Se incluyen datos fuente y un atlas reconstruido; la procedencia está en [assets/terrain/README.md](assets/terrain/README.md). La autoría del arte original corresponde a Nintendo, Creatures Inc. y GAME FREAK; pret no es propietario de ese arte.

Proyecto de fans gratuito y no comercial, sin afiliación oficial. Los avisos de PokéSurvivor se conservan en LICENSE-NONCOMMERCIAL.md. El código nuevo usa la misma licencia no comercial; los recursos ajenos conservan sus propias condiciones y titulares.
