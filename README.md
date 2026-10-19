# Poken Hunters

**Explora. Captura. Regresa.** Un roguelite de expediciones Pokémon para escritorio y móvil, ambientado en el archipiélago Aurora. Motor, interfaz, escenarios, combate y progresión rehechos desde cero, partiendo de los recursos locales de PokéSurvivor / Monti Edition.

Proyecto de fans gratuito y no comercial. Sin cuentas, anuncios, compras, servicios de IA, analítica ni dependencias de ejecución. Los sprites y fuentes están incluidos: no se descargan al jugar.

## Jugar

- **Windows:** abre `Jugar.cmd` o haz doble clic en `index.html`.
- **Otros sistemas:** abre `index.html` en un navegador moderno.
- **Servidor local:** con Node 18 o posterior, ejecuta `npm start` y abre [localhost:8787](http://localhost:8787).
- **Móvil en tu red Wi-Fi:** con el servidor abierto en el ordenador, visita `http://IP-DEL-ORDENADOR:8787`. Ambos dispositivos deben estar en la misma red y el cortafuegos debe permitir ese puerto. El juego se adapta a vertical y horizontal.
- **Alojamiento web:** publica esta carpeta como un sitio estático bajo HTTPS. Las rutas son relativas, incluso en una subcarpeta. Después de la primera carga completa, el service worker guarda el juego para jugar sin conexión. En los navegadores compatibles puedes añadirlo a la pantalla de inicio.

Abrir el archivo directamente funciona sin servidor; la instalación y el service worker requieren HTTPS o localhost. El progreso de un archivo local y el de una dirección web son partidas independientes.

## Una expedición

1. Elige entre seis líderes iniciales: **Pikachu, Charmander, Squirtle, Bulbasaur, Eevee y Riolu**. Cualquier especie descubierta puede convertirse en líder. Pikachu empieza acompañado de Squirtle y Bulbasaur; puedes cambiar o quitar a los acompañantes desde la Pokédex.
2. Explora el mapa y activa **tres balizas**, permaneciendo cerca de cada una durante tres segundos. La flecha junto a tu Pokémon y el minimapa muestran el camino.
3. Tu equipo ataca automáticamente. Recoge cristales, sube de nivel y elige entre tres mejoras aleatorias. Algunas líneas evolutivas evolucionan en los niveles 5 y 9 de la expedición.
4. Algunos Pokémon quedan **aturdidos** al agotar sus PS. Verás una estrella y un círculo: acércate y pulsa **Capturar**. La captura consume una Poké Ball y se guarda inmediatamente. Los shiny siempre quedan aturdidos antes de escapar. Se recuperan si tardas demasiado.
5. Las balizas despiertan al **guardián**. Evita sus zonas rojas, usa tu habilidad y véncelo. Permanece dos segundos en el portal para regresar con la recompensa completa.

Cada expedición tiene un límite de **siete minutos**. Si te debilitas o decides retirarte, conservas las capturas y parte de los puntos. Las mejoras del campamento son permanentes; los niveles, evoluciones de combate y ventajas de una expedición se reinician en la siguiente. Las especies evolucionadas quedan registradas en tu Pokédex.

### Controles

| Acción | Escritorio | Móvil |
|---|---|---|
| Mover | WASD, flechas o arrastrar por la izquierda | Arrastrar por la izquierda |
| Esquiva con invulnerabilidad breve | Espacio | Botón Esquiva |
| Habilidad de área | Q | Botón de habilidad |
| Capturar un Pokémon aturdido cercano | E | Botón Capturar |
| Elegir mejora | 1, 2, 3 o clic | Tocar una tarjeta |
| Pausa | Esc, P o botón | Botón de pausa |

Los ataques básicos son automáticos. Cambiar de pestaña pausa el juego.

## Archipiélago Aurora

| Destino | Guardián | Para desbloquear |
|---|---|---|
| Bosque Alba | Venusaur ancestral | Disponible al empezar |
| Caldera Carmesí | Charizard de la caldera | Superar Bosque Alba |
| Santuario Lunar | Mewtwo, guardián del eco | Superar Caldera Carmesí |

**79 especies obtenibles**, animaciones direccionales, variantes shiny, equipo de tres, ataques elementales, ventajas de tipos, evolución, ocho ventajas de expedición, tres líneas de mejoras permanentes y seis insignias. Suministros, fuentes, encuentros raros, una estampida y escenarios generados con semillas diferentes en cada partida.

Los ataques cambian de comportamiento: el rayo encadena objetivos, el agua abre un abanico, las hojas perforan, el fuego explota y las estrellas persiguen. La música y los efectos se sintetizan localmente con Web Audio.

## Guardado

Se usa exclusivamente `localStorage`, con la clave `poken-hunters.save.v1`. No se lee ni se modifica la partida de PokéSurvivor. La Pokédex, shiny, líder, acompañantes, puntos, mejoras, insignias y estadísticas son permanentes. **Una expedición en curso no se reanuda después de cerrar o recargar la página.**

En **Ajustes** puedes exportar una copia JSON e importarla en otro dispositivo. La importación reemplaza la partida de Poken Hunters de ese navegador. Elimina valores desconocidos y limita los niveles de mejoras. Borrar los datos del navegador elimina el guardado, así que exporta una copia si deseas conservarlo.

## Desarrollo y verificación

```sh
npm test                       # pruebas de simulación, sin dependencias
npm run check                  # sintaxis, especies, sprites y caché
node tools/balance.cjs          # partidas simuladas completas, sin invulnerabilidad
node tools/build-offline.cjs    # regenerar después de cambiar código o recursos
node tools/make-icons.cjs       # regenerar los iconos PNG
npm start                      # servidor estático, puerto 8787
```

La prueba de dispositivos está en `/tools/device-preview.html`: simula pantallas de 390 × 844, 360 × 740 y 844 × 390 en un iframe. Las direcciones con `?qa=1` o `?device-test=1` usan un guardado de pruebas independiente.

No hay proceso de compilación ni instalación de paquetes. Consulta [arquitectura y diseño](docs/DESIGN.md) y [validación](docs/VALIDATION.md).

## Procedencia y licencias

Esta carpeta y este repositorio son **independientes** de `pokesurvivor-monti-edition`. No incluyen su historial Git, configuración Firebase, cuentas, registros ni guardados. Se han reutilizado únicamente una selección de sprites, metadatos, nombres, fuentes y los avisos de licencia y atribución.

Base local de referencia: `alvaromontorio/pokesurvivor-monti-edition`, commit `5d209c45703d69a14701752598399c43cc460e08`; original: [JPTER78/pokesurvivor](https://github.com/JPTER78/pokesurvivor).

Required Notice: Copyright 2026 JPTER78 (https://github.com/JPTER78/pokesurvivor)

Los términos no comerciales se conservan en [LICENSE-NONCOMMERCIAL.md](LICENSE-NONCOMMERCIAL.md). Sprites de [PMDCollab / SpriteCollab](https://github.com/PMDCollab/SpriteCollab), con atribución a sus artistas en [CREDITS.md](CREDITS.md). Fuente Pixelify Sans bajo SIL OFL, incluida en `assets/fonts/OFL.txt`. Pokémon pertenece a Nintendo, Creatures Inc. y GAME FREAK. Este proyecto no está afiliado a dichas empresas.
