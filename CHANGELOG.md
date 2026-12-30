# Changelog

## Unreleased

- All games are on engine 10.0.0: Omega Drift, Run, Golf and Bowling exported again from editor 0.39.0, and Omega Terreno built with it. Frames no longer wait for the GPU: up to twice as many a second on a fast one.
- The games' source gives the engine its background (`engine.render`), so no frame waits for the GPU to tell it.
- The games' source is for omega-game-engine 10: tyre marks are written to the mesh of their renderer (`gpuMesh`), and `writeToDepthBuffer` is spelt right. They play as before.
- Omega Drift, Run, Golf and Bowling: exported again from editor 0.35.0, with a loading screen, so no scene appears in pieces. All games are on engine 9.12.0, which draws shadows faster in Firefox.
- All games are on engine 9.10.2: they start much sooner in Firefox, where the page used to stand still for 15 seconds or more.
- Omega Terreno: built with omega-game-engine 9.10.1, whose terrain functions are now methods of classes (`TerrainRelief`, `Heightmaps`, `CaveDrafts`, `GrassTiles`). It plays as before.
- Omega Drift, Run, Golf and Bowling: exported again from the editor's examples (API 1.16.0, editor 0.34.0), whose interface and world are now made in the editor. Bit plays Bowling too, Drift has scenery of its own for each kind of track, and all four have post-processing. They share one player again, `docs/player/` (omega-game-engine 9.10.0).
- Omega Run: exported again from the editor's example (API 1.15.0, omega-game-engine 9.10.0), with particles, post-processing and an interface made by the engine. The arrow keys and Shift work again, and the camera comes down the flag with Bit. It has its own player, `docs/platformer/player/`.
- Omega Golf: exported again from the editor's example (API 1.15.0, omega-game-engine 9.10.0). Bit plays it, with a minimap, a power bar in metres, particles, the keyboard or a controller, and turns by who is farthest from the flag. It has its own player too; Drift and Bowling stay on the shared one.
- Omega Drift, Run, Golf and Bowling are now the Omega editor's example projects, exported with Build game (omega-game-engine 9.5.0, editor 0.27.0): `docs/<game>/` holds each game and `docs/player/` the player they share. Their `src/<game>/` code-only versions are kept but no longer built. The list's screenshots are the examples'.
- Omega Run: the HUD, the menus, the world map and the touch buttons are drawn by the engine's interface (`src/platformer/src/ui/`) and no longer HTML; arrows, Enter and the gamepad go through every menu (omega-game-engine 8.1.0).
- Omega Terreno: ◎ Gruta digs caves. Drag a tunnel like a ramp, from its mouth to where it ends, dropping by Descida; a drag from a tunnel's end carries it on. Tap for a pit (Poço, Fundo), or Tapar to fill one. Caves have rough rock walls (Irregular), a flat earth floor, darker deeper, a round mouth and a collider. They are undone like strokes and saved with the world (omega-game-engine 6.4.0).
- Omega Terreno: a cave editor (◎ Gruta → Criar / Editar). Caves are drawn node by node (Entrada, Túnel, Câmara, each with a radius and depth) in a panel and dug on Aplicar. Tunnels follow the ground with rock over their roof and wind a little; caves link into one; a dug cave can be edited again.
- Omega Terreno: cave mouths look less like circles: tunnels are arches on a flat floor, and mouths get bumps at two scales. Irregular now starts at 70%.
- Omega Terreno: on foot (🚶 Andar) you walk into caves. In a cave, the colliders hold you (floors, falls, walls you slide along), a lantern lights up underground, the water stays out, and the sky's light fades deeper in. Cave mouths are no longer round: they get bumps, as the walls do.
- Omega Terreno: a grass editor (☰, R or ✎): kinds of grass with their shape and colours, mixed in patches, saved with the terrain.
- Omega Terreno: grass (🌱 Relva, a density) near the camera, swaying in the wind, where the grass layer is; trees drawn as instances (omega-game-engine 6.2.0).
- Omega Terreno uses the engine's terrain tools and vegetation (omega-game-engine 6.1.0): its own ramp, brushes, growing, relief and trees moved there; trees now grow where the grass layer is, by the rules or the painting.
- Omega Terreno: trees (🌲 Árvores, a density): pines and broadleaves in woods and clearings, by the height and slope rules or the painting, off the water; rebuilt per chunk after a change; solid on foot. Merged meshes per chunk until the engine has instancing.
- Omega Terreno: a relief generator (☰ or G): presets, a seed and nine numbers (scale, height, base, detail, roughness, ridges, flat valleys, twist, island), a map preview, the terrain following live as one undo step; heightmaps out as PNG or .r16 and in from any grey image.
- Omega Terreno: ⟲ Recomeçar do zero in the ☰ menu (tapped twice): back to 3 × 3 chunks of the original relief, no painting, water or balls.
- Omega Terreno: a camera that moves (grab, zoom to the cursor, keys, double tap, Centrar), and new tools: Rampa, Socalcos, Carimbo (hill, crater, plateau, volcano), Erosão and Aumentar (up to 25 chunks); a Dureza slider; water with a level; Andar, on foot at eye height; the terrain saves itself in the browser and to `.terreno` files.
- The games live in `src/<game>/`.
- The READMEs show each game: pictures, controls, what it is made of.
- Omega Terreno (`src/terrain/`): a demo of the engine's terrain (6.0.0), to sculpt and paint with a finger or the mouse, undo, bake the rules, make a new relief and drop Rapier balls; a card on the games page.
- The games move here from the engine repository, with their history: bowling,
  golf, platformer and drift. They import `omega-game-engine`, pointed at the
  engine's source next to this repository by the build and the tests.
- GitHub Pages serves `docs/` from `develop`.
