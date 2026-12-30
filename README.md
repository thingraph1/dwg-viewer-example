# dwg-viewer-example

Live examples showing how to view **2D DWG, DXF and PDF drawings** in the browser with the **x-viewer** WebGL / Three.js SDK.

**Try it:** [online viewer](https://cad.thingraph.site/) ·
[live SDK demos](https://dwg.thingraph.site/) ·
[VS Code: DWG Viewer](https://marketplace.visualstudio.com/items?itemName=thingraph.dwg-viewer) ·
[VS Code: CAD Viewer](https://marketplace.visualstudio.com/items?itemName=thingraph.cad-viewer) ·
[Google Drive](https://drive.thingraph.site/) — all built with `@x-viewer/core`.

## Before using the examples / 使用示例前

The example code is licensed under MITNC-1.0. Each dependency has its own license. You may embed the compiled proprietary core in commercial and closed-source apps at no charge. Some demos register the public DWG loader even when showing a DXF or PDF. For DXF alone, start with the example below.

示例代码采用 MITNC-1.0 许可，依赖分别适用各自的许可。编译后的专有核心包可免费嵌入商业和闭源产品。部分示例即使显示 DXF 或 PDF 也会注册公开 DWG 加载器。只需 DXF 时，可直接使用下方的接入示例。

The public `@x-viewer/dwg` package uses LibreDWG under **GPL-3.0-or-later**. For closed-source DWG, [contact Thingraph](mailto:thingraph@outlook.com) about a separate commercial parser and distribution terms. Installing the public package grants no commercial DWG license.

公开包 `@x-viewer/dwg` 使用 LibreDWG（GPL-3.0-or-later）。闭源应用接入 DWG 前，请联系 Thingraph 确认独立的商业解析器及分发授权。安装公开包不会获得商业 DWG 授权。

[Licensing](https://docs.thingraph.site/guide/licensing) · [中文许可指南](https://docs.thingraph.site/zh/guide/licensing)

## Run examples locally

```bash
npm install
npm start
```

Open `http://localhost:8080` in your browser.

---

## Install in your own project

`three` is a peer dependency so your app and x-viewer share a single copy of Three.js.

```bash
npm install three @x-viewer/core @x-viewer/plugins
```

Or use the drop-in `<x-viewer>` Web Component or React wrapper:

```bash
npm install three @x-viewer/core @x-viewer/plugins @x-viewer/element
# or for React 18/19:
npm install three @x-viewer/core @x-viewer/plugins @x-viewer/element @x-viewer/react
```

### Quick Start – Viewer2d (DXF)

```typescript
import { Viewer2d } from "@x-viewer/core";

const viewer = new Viewer2d({
    containerId: "myCanvas",
    enableSpinner: true,
    enableLayoutBar: true,
});

// Load open-licensed SHX / TrueType / OpenType fonts (included in ./libs/fonts/)
await viewer.setFont([
    "/fonts/hershey-simplex.shx",
    "/fonts/LiberationSans-Regular.ttf",
    "/fonts/NotoSansSC-Regular.otf",
]);

await viewer.loadModel(
    {
        modelId: "plan",
        name: "sample",
        src: "/drawings/sample.dxf",
    },
    (event) => {
        if (event.total > 0) {
            const progress = ((event.loaded * 100) / event.total).toFixed(0);
            console.log(`${event.type}: ${progress}%`);
        }
    }
);

viewer.goToHomeView();
```

### Quick Start – `<x-viewer>` Web Component

```html
<x-viewer
    src="./models/dxf/dxf_1.dxf"
    fonts="./libs/fonts/hershey-simplex.shx,./libs/fonts/LiberationSans-Regular.ttf"
    style="display: block; width: 100%; height: 600px;"
></x-viewer>

<script type="module">
    import "@x-viewer/element";
</script>
```

---

## Optional DWG setup

For the public LibreDWG implementation under **GPL-3.0-or-later**, follow the [DWG guide](https://docs.thingraph.site/guide/dwg) and register the loader before opening a DWG. For closed-source integration, [contact Thingraph](mailto:thingraph@outlook.com) to confirm the commercial build and redistribution terms.

## Packages & Licensing

| Package | Description | License |
|---|---|---|
| `@x-viewer/core` | Core 2D/3D WebGL viewer engine (`Viewer2d`, `Viewer3d`, DXF parser) | Proprietary — **free for commercial use** (closed source; no reverse engineering or competing SDK resale) |
| `@x-viewer/plugins` | Toolbar (built-in Tabler SVG icons), measurement, markup, layers, section, PDF/IFC/STEP/3DM loaders | MITNC-1.0 |
| `@x-viewer/ui` | Reusable UI components and i18n helpers | MITNC-1.0 |
| `@x-viewer/element` | `<x-viewer>` Web Component for any framework | MITNC-1.0 |
| `@x-viewer/react` | React 18/19 component wrapper | MITNC-1.0 |
| `@x-viewer/builder` | Parametric 3D scene utilities | MITNC-1.0 |
| `@x-viewer/editor` | 2D/3D scene editor | MITNC-1.0 |
| `@x-viewer/dwg` | Browser-side DWG support (Web Worker + WASM) | Public LibreDWG implementation under GPL-3.0-or-later |
| `@x-viewer/compare` | Drawing revision comparison & PDF diff report | Private preview. Separate commercial or written evaluation agreement, including DXF-only comparison |

Example code in this repository is licensed under the [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE).
For details on Thingraph's commercial DWG parsing license (powered by MLightCAD `@mlightcad/dwg-converter`), see [DWG-LICENSE.md](./DWG-LICENSE.md).

---

## Key Features

- **2D CAD & PDF**: Load and view DWG, DXF, and vector PDF drawings entirely in the browser with layouts, layers, SHX/TTF/OTF fonts, hatches, dimensions, and paper space viewports.
- **Measurement & Markups**: Distance, area, angle, and coordinate measurements with object snapping (metric and imperial units), markups, hotpoints, undo/redo, and screenshots.
- **Zero-CSS icons**: `@x-viewer/plugins` bundles inline Tabler SVG icons (MIT) — no external icon fonts required.
- **Clean open fonts**: Sample fonts in `libs/fonts/` are freely licensed (`hershey-simplex.shx`, `LiberationSans-Regular.ttf`, `NotoSansSC-Regular.otf`).

### Snapshots

- Load and view drawings
  <br><img src="images/snapshots/load_and_view.gif" width="400">
- Switch between layouts
  <br><img src="images/snapshots/layouts.gif" width="400">
- Distance measurement
  <br><img src="images/snapshots/measure_dist.gif" width="400">
- Fill patterns
  <br><img src="images/snapshots/fill_patterns.gif" width="400">
- Markups
  <br><img src="images/snapshots/markups.gif" width="400">

---

## Feedback and support

- **Bug?** [Open an issue](https://github.com/thingraph1/dwg-viewer-example/issues/new/choose) with the drawing
  (zip it, GitHub doesn't accept `.dwg`/`.dxf` directly) and a screenshot of how it should look.
  This is the place for the SDK, the online viewers, and the VS Code extensions.
- **Question or idea?** [Discussions](https://github.com/thingraph1/dwg-viewer-example/discussions)
- **Drawing can't be public, or commercial license?** [thingraph@outlook.com](mailto:thingraph@outlook.com)
- **Security issue?** [Report it privately](https://github.com/thingraph1/dwg-viewer-example/security/advisories/new)
- **Website:** [www.thingraph.site](https://www.thingraph.site/)

## Documentation and product scope

[Getting started](https://docs.thingraph.site/guide/getting-started) · [Format and product matrix](https://docs.thingraph.site/guide/formats) · [PDF setup](https://docs.thingraph.site/guide/pdf).

DWG Viewer opens 2D DWG/DXF drawings; CAD Viewer inspects 3D models; CAD Editor edits 3D scenes in the web app. PDF is available in these SDK examples. Drawing comparison is in commercial private preview and is not included in the public demos. Files are processed on your device; opening local files does not upload them to Thingraph servers.
