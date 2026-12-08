# Three.js Template

A Vite + Three.js starter template with a class-based architecture (Bruno Simon style). Includes Tweakpane and Stats.js for debugging.

## Getting Started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
```

For debug mode, append `#debug` to the URL: `http://localhost:5173/#debug`
(This shows the Tweakpane panel and the Stats FPS meter.)

## Tech Stack

- [Vite](https://vitejs.dev)
- [Three.js](https://threejs.org)
- [Tweakpane](https://tweakpane.github.io/docs/) (v4, `addBinding`)
- [Stats.js](https://github.com/mrdoob/stats.js)

## Project Structure

```
project/
├─ index.html
├─ public/
│  └─ textures/            # static assets (textures, models, fonts)
└─ src/
   ├─ main.js              # starts the Experience
   ├─ style.css
   └─ Experience/
      ├─ Experience.js     # Core (singleton)
      ├─ Camera.js
      ├─ Renderer.js
      ├─ sources.js        # List of assets to load
      ├─ World/
      │  ├─ World.js       # Manages scene objects
      │  └─ Cube.js        # Example object
      └─ Utils/
         ├─ EventEmitter.js
         ├─ Sizes.js
         ├─ Time.js
         ├─ Resources.js
         └─ Debug.js
```

## Class Overview

| Class | Responsibility |
|---|---|
| `EventEmitter` | Event system with `on`, `off`, `trigger` |
| `Sizes` | width, height, pixelRatio; emits `resize` |
| `Time` | Single animation loop; `delta`, `elapsed`; emits `tick` |
| `Experience` | Singleton core; creates everything, dispatches `resize` / `update` / `destroy` |
| `Camera` | PerspectiveCamera + OrbitControls (`camera.instance`) |
| `Renderer` | WebGLRenderer, handles resize and rendering |
| `Resources` | Loads assets, emits `ready` when done |
| `World` | Holds scene objects, creates them after `ready` |
| `Cube` | Example textured mesh |
| `Debug` | Tweakpane + Stats, only active with `#debug` |

## Flow

```
Sizes ──'resize'──▶ Experience.resize() ──▶ Camera ──▶ Renderer
Time  ──'tick'────▶ Experience.update() ──▶ Camera ──▶ World ──▶ Renderer
Resources ──'ready'──▶ World (creates objects)
```

Creation order matters: Debug → Resources → Sizes/Time → Scene → Camera → Renderer → World.

## Adding New Things

For every new class, follow 5 steps:

**import → constructor → resize → update → destroy** (skip what you don't need)

| What you're adding | What to do |
|---|---|
| 3D object | Write `World/Xyz.js` → create it in `World.js`, call its `update` / `destroy` |
| Lights | `World/Lights.js` → `World.js` |
| Helper system (Mouse, Scroll) | In `Utils/`, extend `EventEmitter` → add to `Experience.js` |
| Texture / model | Put in `public/` → add an entry to `sources.js` → use `resources.items.name` |
| New asset type (GLTF) | Update `Resources.setLoaders()` and `startLoading()` |
| Shader | `World/shaders/*.glsl` → use `ShaderMaterial` in the object, update uniforms in `update()` |
| Debug option | In the relevant class, add a folder inside `if (this.debug.active)` |
| Post-processing | Create `PostProcessing.js`; use the composer in `Renderer.update/resize` |

## Golden Rules

1. **One loop:** `requestAnimationFrame` lives only in `Time`.
2. **One source of truth:** Read sizes only from `Sizes`.
3. **Single responsibility:** Each class does one job.
4. **Clean up:** Write `destroy()` for everything (`dispose`, `off`, remove listeners).
5. **Tie speed to time:** Use `time.elapsed` or `time.delta`, never fixed per-frame values.
6. **File name casing:** Import paths must match the file names on disk exactly (Vercel/Linux is case-sensitive).

## Notes

- Set `texture.colorSpace = THREE.SRGBColorSpace` on color textures (not on data textures such as normal maps).
- Keep textures at 1024–2048 px.
- Call `experience.destroy()` from the console to clean up the whole system and reset the singleton.
- `Camera` is a wrapper; pass `camera.instance` to the renderer.

## Roadmap

- [ ] GLTF model loading
- [ ] `Lights.js` and `Environment.js`
- [ ] First `ShaderMaterial` and `uTime` uniform
- [ ] Post-processing
