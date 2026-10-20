# Poken Hunters · 2.0.1

**Acción, hordas y pixel art Pokémon.** Muévete, deja que tu equipo ataque automáticamente y construye una combinación de mejoras capaz de arrasar el campo de batalla.

Esta revisión vuelve al género del juego original. Sustituye la primera propuesta de expediciones por seis oleadas y tres jefes. El escenario utiliza tiles de 16 píxeles de la época GBA; el mundo se dibuja a resolución reducida y se amplía sin suavizado. Menús, HUD y mejoras siguen una estética de videojuego retro.

La revisión 2.0.1 corrige el montaje de árboles y agua, la carga de animaciones y los solapamientos del HUD. Guarda el terreno en una caché gráfica, elimina desenfoques por proyectil, consulta colisiones por celdas y usa pasos de simulación independientes de los FPS con interpolación visual.

## Jugar

- Abre `Jugar.cmd` en Windows o haz doble clic en `index.html`.
- Para servirlo en tu red: `npm start`, con Node 18 o posterior. Abre [localhost:8787](http://localhost:8787).
- En móvil, con el servidor abierto en tu ordenador, entra en `http://IP-DEL-ORDENADOR:8787` desde la misma Wi-Fi. El cortafuegos debe permitir ese puerto.
- También puede publicarse en cualquier hosting estático HTTPS. Espera al indicador **LISTO SIN RED** para que el paquete completo quede disponible sin conexión. En navegadores compatibles puede añadirse a la pantalla de inicio.

No hay compilación, dependencias de ejecución, cuentas, publicidad, analítica ni compras. Todo el contenido necesario está incluido.

## Cómo se juega

1. Elige líder y hasta dos acompañantes en la Pokédex. Hay seis líderes iniciales: Pikachu, Charmander, Squirtle, Bulbasaur, Eevee y Riolu. Cualquier especie descubierta puede liderar el equipo.
2. Sobrevive a las oleadas. Tus Pokémon atacan solos; tú controlas el movimiento, la esquiva y el poder especial.
3. Recoge cristales de experiencia y elige una de tres mejoras al subir de nivel. Combina daño, velocidad de ataque, multitiro, críticos, regeneración, **cuchillas orbitales**, **anillos de fuego** y **absorción de vida**.
4. Algunas líneas evolutivas evolucionan en los niveles 5 y 9. El arma principal también gana proyectiles con el nivel.
5. Captura Pokémon aturdidos: una estrella indica que puedes acercarte y usar una Poké Ball. Los shiny siempre quedan aturdidos antes de desaparecer.
6. Los minibosses llegan al minuto **1** y **2**; el jefe final, al minuto **4**. Derrota a los tres antes del minuto **6** para ganar y desbloquear el siguiente mapa. Si un jefe sigue vivo, el siguiente espera a que lo derrotes.

Los jefes dejan curación, experiencia y Poké Balls. Hay cofres, fuentes, especies raras y eventos de estampida. No necesitas activar balizas ni regresar a un portal.

| Acción | Escritorio | Móvil |
|---|---|---|
| Mover | WASD, flechas o arrastrar por la izquierda | Joystick por arrastre |
| Esquiva | Espacio | Botón Esquiva |
| Poder especial | Q | Botón de poder |
| Capturar | E | Botón Capturar |
| Elegir mejora | 1, 2, 3 o clic | Tocar tarjeta |
| Pausa | Esc, P o botón | Botón de pausa |

Cambiar de pestaña pausa la partida. Los controles funcionan en vertical y horizontal.

## Mapas y colección

- **Bosque Alba:** pradera GBA, caminos, árboles, flores y agua. Jefes: Scyther, Snorlax y Venusaur.
- **Caldera Carmesí:** paleta cálida y lava. Jefes: Onix, Tyranitar y Charizard. Se desbloquea al superar el bosque.
- **Santuario Lunar:** vegetación violeta y terreno nocturno. Jefes: Gengar, Dragonite y Mewtwo. Se desbloquea al superar la caldera.

Hay **79 especies obtenibles**, sprites animados direccionales y variantes shiny. Los ataques tienen comportamientos distintos: rayos en cadena, abanicos de agua, hojas perforantes, explosiones y proyectiles que buscan al enemigo. Los tipos afectan al daño con reglas simplificadas para un juego de acción.

## Progreso

El guardado local conserva especies, shiny, equipo, puntos, mejoras permanentes y estadísticas. Se mantiene la clave independiente `poken-hunters.save.v1` para conservar las partidas de la primera revisión. No se lee el guardado de PokéSurvivor.

Las capturas se guardan inmediatamente. Los niveles y ventajas de combate se reinician en cada partida; las especies evolucionadas quedan registradas. Al perder o retirarte conservas las capturas y parte de los puntos. En **Mejoras** puedes invertir los puntos en daño, PS y provisiones permanentes.

Desde **Ajustes** puedes exportar e importar una copia JSON para cambiar de dispositivo. Importar reemplaza el guardado de este juego en ese navegador. Las partidas en curso no se reanudan al cerrar o recargar.

## Desarrollo

```sh
npm test                       # 21 pruebas de simulación
npm run check                  # sintaxis, especies, sprites y caché
node tools/balance.cjs          # partidas completas simuladas
node tools/build-offline.cjs    # regenerar tras cambiar código o recursos
npm start                      # puerto 8787
```

`/tools/device-preview.html` permite comprobar viewports de 390 × 844, 360 × 740 y 844 × 390. Las direcciones con `?qa` o `?device-test` usan un guardado de pruebas separado. `tools/terrain-preview.html` muestra los metatiles numerados.

Consulta [diseño](docs/DESIGN.md), [validación](docs/VALIDATION.md), [créditos originales](CREDITS.md) y [créditos de Poken Hunters](CREDITS-POKEN-HUNTERS.md).

## Procedencia

Repositorio y carpeta independientes de `pokesurvivor-monti-edition`. El proyecto original no se modifica. Base local: commit `5d209c45703d69a14701752598399c43cc460e08`.

Se reutilizan sprites, datos y funciones de pixel art de [PokéSurvivor](https://github.com/JPTER78/pokesurvivor), con sus avisos. Los sprites provienen de [PMDCollab / SpriteCollab](https://github.com/PMDCollab/SpriteCollab), con atribución completa en CREDITS.md. Los tiles GBA se reconstruyen a partir de [pret/pokefirered](https://github.com/pret/pokefirered/tree/master/data/tilesets/primary/general); véase [su procedencia](assets/terrain/README.md). Pixelify Sans conserva su licencia SIL OFL.

Required Notice: Copyright 2026 JPTER78 (https://github.com/JPTER78/pokesurvivor)

Proyecto de fans gratuito y no comercial. Pokémon pertenece a Nintendo, Creatures Inc. y GAME FREAK. No hay afiliación oficial. Términos en LICENSE y LICENSE-NONCOMMERCIAL.md.
