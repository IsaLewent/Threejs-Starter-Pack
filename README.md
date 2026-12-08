# Three.js Template

Vite + Three.js tabanlı, class mimarili (Bruno Simon tarzı) başlangıç şablonu. Tweakpane ve Stats.js ile debug desteği içerir.

## Kurulum

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # production build
```

Debug modu için adresin sonuna `#debug` ekle: `http://localhost:5173/#debug`
(Tweakpane paneli ve Stats FPS göstergesi açılır.)

## Teknolojiler

- [Vite](https://vitejs.dev)
- [Three.js](https://threejs.org)
- [Tweakpane](https://tweakpane.github.io/docs/) (v4, `addBinding`)
- [Stats.js](https://github.com/mrdoob/stats.js)

## Klasör Yapısı

```
project/
├─ index.html
├─ public/
│  └─ textures/            # statik dosyalar (texture, model, font)
└─ src/
   ├─ main.js              # Experience'ı başlatır
   ├─ style.css
   └─ Experience/
      ├─ Experience.js     # Merkez (singleton)
      ├─ Camera.js
      ├─ Renderer.js
      ├─ sources.js        # Yüklenecek dosya listesi
      ├─ World/
      │  ├─ World.js       # Sahne nesnelerini yönetir
      │  └─ Cube.js        # Örnek nesne
      └─ Utils/
         ├─ EventEmitter.js
         ├─ Sizes.js
         ├─ Time.js
         ├─ Resources.js
         └─ Debug.js
```

## Class Haritası

| Class | Görevi |
|---|---|
| `EventEmitter` | `on`, `off`, `trigger` ile olay sistemi |
| `Sizes` | width, height, pixelRatio; `resize` olayı |
| `Time` | Tek animasyon döngüsü; `delta`, `elapsed`; `tick` olayı |
| `Experience` | Singleton merkez; her şeyi kurar, `resize`/`update`/`destroy` dağıtır |
| `Camera` | PerspectiveCamera + OrbitControls (`camera.instance`) |
| `Renderer` | WebGLRenderer, resize ve render |
| `Resources` | Dosyaları yükler, bitince `ready` olayı |
| `World` | Nesneleri toplar, `ready` sonrası oluşturur |
| `Cube` | Texture kaplı örnek mesh |
| `Debug` | Tweakpane + Stats, sadece `#debug` ile aktif |

## Akış

```
Sizes ──'resize'──▶ Experience.resize() ──▶ Camera ──▶ Renderer
Time  ──'tick'────▶ Experience.update() ──▶ Camera ──▶ World ──▶ Renderer
Resources ──'ready'──▶ World (nesneleri kurar)
```

Oluşturma sırası önemlidir: Debug → Resources → Sizes/Time → Scene → Camera → Renderer → World.

## Yeni Bir Şey Eklerken

Her yeni class için 5 adım:

**import → constructor → resize → update → destroy** (gereksiz olanı atla)

| Ne eklenecek | Yapılacak |
|---|---|
| 3D nesne | `World/Xyz.js` yaz → `World.js` içinde oluştur, `update`/`destroy` çağır |
| Işık | `World/Lights.js` → `World.js` |
| Yardımcı sistem (Mouse, Scroll) | `Utils/` içinde, `EventEmitter`'dan extend → `Experience.js` |
| Texture / model | `public/` içine koy → `sources.js`'e satır ekle → `resources.items.isim` |
| Yeni dosya türü (GLTF) | `Resources.setLoaders()` ve `startLoading()` |
| Shader | `World/shaders/*.glsl` → nesnede `ShaderMaterial`, uniform'u `update()`'te güncelle |
| Debug ayarı | İlgili class'ta `if (this.debug.active)` içinde kendi folder'ını aç |
| Post-processing | `PostProcessing.js`; `Renderer.update/resize` içinde composer kullan |

## Altın Kurallar

1. **Tek döngü:** `requestAnimationFrame` sadece `Time` içinde.
2. **Tek kaynak:** Boyutlar sadece `Sizes`'tan okunur.
3. **Tek sorumluluk:** Her class tek iş yapar.
4. **Temizlik:** Eklenen her şeye `destroy()` yaz (`dispose`, `off`, listener kaldırma).
5. **Hızı zamana bağla:** `time.elapsed` veya `time.delta` kullan, kare başına sabit değer kullanma.
6. **Dosya adı büyük/küçük harf:** Import yolu, diskteki adla birebir aynı olmalı (Vercel/Linux duyarlıdır).

## Notlar

- Renk texture'larında `texture.colorSpace = THREE.SRGBColorSpace` ayarla (normal map gibi veri texture'larında ayarlama).
- Büyük texture'ları 1024–2048 px'e küçült.
- `experience.destroy()` konsoldan tüm sistemi temizler ve singleton'ı sıfırlar.
- `Camera` bir sarmalayıcıdır; renderer'a `camera.instance` verilir.

## Yol Haritası

- [ ] GLTF model yükleme
- [ ] `Lights.js` ve `Environment.js`
- [ ] İlk `ShaderMaterial` ve `uTime` uniform'u
- [ ] Post-processing
