# DISTURBANCE — 3D Virtual Contemporary Art Exhibition (WebGL / Three.js)

[![Three.js](https://img.shields.io/badge/Three.js-WebGL%203D-000000?style=flat-square&logo=threedotjs)](https://threejs.org/)
[![Draco GLB](https://img.shields.io/badge/Draco-Compressed%20GLB-c44b2f?style=flat-square)](https://google.github.io/draco/)
[![Zero Build](https://img.shields.io/badge/Setup-Zero%20Build%20%2F%20Pure%20ESM-2e7d32?style=flat-square)](#quick-start)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

An interactive **500 m² 3D Virtual Exhibition** built with **Blender → Draco-compressed GLB → Vanilla Three.js (ES Modules)** — zero bundler, zero external CDN dependencies, runs smoothly even on thin-and-light laptops, and deploys directly to **GitHub Pages**.

> *"Có những đổ vỡ không khiến người ta rời đi. Chỉ khiến họ không còn có thể ở cạnh nhau như trước."*  
> **DISTURBANCE** — Individual Academic Exhibition Design Project · Urban Art Major, Faculty of Architecture & Planning, Hanoi University of Civil Engineering (HUCE).

---

## Visual Preview

| 3D Architectural Overview (Blender Cycles) | Main Exhibition Hall (3000K Gallery Lighting) |
| :---: | :---: |
| ![Overview 3D](./docs/preview/overview_3d.jpg) | ![Gallery Hall](./docs/preview/gallery_hall.jpg) |

| Station 02 — Ceramic Sculpture (Web 3D) | Station 03 — Spatial Installation (Web 3D) |
| :---: | :---: |
| ![Web 3D Ceramics](./docs/preview/web_ceramic_station.jpg) | ![Web 3D Installation](./docs/preview/web_installation_station.jpg) |

<details>
<summary><b>Architectural Floor Plan (500 m² · 4 Curatorial Stations)</b></summary>
<br />
<p align="center">
  <img src="./docs/preview/cad_floorplan.jpg" alt="DISTURBANCE 500m2 Floor Plan" width="85%" />
</p>
</details>

---

## Key Features

- **500 m² Spatial Architecture & 24 Artworks across 4 Curatorial Stations:**
  - **Station 01 — Relief & Wall Works (`W-01` – `W-13`)**: Wall-mounted mixed-media reliefs & paintings with warm museum spotlighting.
  - **Station 02 — Ceramic Sculptures (`B-01` – `B-05`)**: Freestanding pedestal works with 360° camera orbit inspection.
  - **Station 03 — Spatial Installations (`C-01` – `C-05`)**: Suspended & floor-anchored installations with unobstructed walk-through lines.
  - **Station 04 — Black-Box Video Art (`VA-01`)**: Dedicated dark projection room with live synchronized `<video>` texture playback (`va01_web.mp4`).
- **Artogo-Style Guided Navigation + Free Roam:**
  - Clickable bottom **Station Dock** (`00 Tổng quan` → `04 Video Art`) with smooth cubic camera easing.
  - Projected **3D Artwork Pins** opening rich curatorial side-panels (title, medium, dimensions, curatorial note, high-res preview).
  - **Free Roam Controls:** `WASD` / Arrow keys to walk, mouse drag to look/orbit, click any floor point or artwork pin to focus.
  - **Auto-Tour & Director Mode:** Built-in guided tour button, plus `?tour=director` URL parameter for automated 360° showcase capture.
- **Lightweight & Offline-Ready:**
  - Single Draco-compressed scene (`exhibition_500m2_v3_true.glb`, ~12.4 MB) with local Three.js & Draco WASM decoders in `./lib/`.
  - Ambient spatial audio toggle (`ambient.mp3`) and fullscreen mode.

---

## Quick Start

Because browsers restrict `fetch()` / ES Modules over `file://`, serve the folder with any static HTTP server:

### Windows (1-Click)
Double-click **`MO_TRIEN_LAM_AO.bat`** (runs the bundled PowerShell local server on `http://localhost:8080` and opens your browser automatically).

### Any OS (Python / Node)
```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve -p 8080
```
Then open **`http://localhost:8080`** in your browser.

---

## Deploy to GitHub Pages (Free Live Link)

This repository includes `.github/workflows/deploy.yml` and `.nojekyll` for automatic deployment:

1. Push this repository to GitHub (branch `main`).
2. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Wait ~1 minute — your 3D exhibition will be live at:  
   `https://<your-username>.github.io/<repo-name>/`

---

## Project Structure

```text
.
├── index.html                  # Main entry + UI overlays (Welcome, Top Bar, Station Dock, Artwork Panel)
├── styles.css                  # Minimalist museum glassmorphism UI styling
├── app.js                      # Three.js scene, Draco GLB loader, lighting, camera controller, 3D pins, Video Art
├── assets/
│   ├── models/
│   │   └── exhibition_500m2_v3_true.glb   # Draco-compressed 500 m² gallery model
│   ├── textures/               # High-res artwork thumbnails & clean wall textures (w01–w13, portrait)
│   └── media/                  # Video Art loop (va01_web.mp4) & gallery ambient audio (ambient.mp3)
├── lib/                        # Bundled Three.js ESM + GLTFLoader + DRACOLoader + WASM decoders
├── docs/preview/               # Cycles renders, Web 3D captures & CAD plan for documentation
├── MO_TRIEN_LAM_AO.bat         # Windows 1-click launcher
├── start_server.ps1            # Lightweight local HTTP server (PowerShell)
└── .github/workflows/deploy.yml # Auto-deploy to GitHub Pages
```

---

## Author & Academic Credits

- **Artist, Spatial Designer & Developer:** Nguyễn Nam Tùng Khánh (`2060469` · Class `69KDMT`)
- **Institution:** Department of Urban Art, Faculty of Architecture & Planning — Hanoi University of Civil Engineering (HUCE)
- **Email:** khanhstargreen@gmail.com
- **Note:** Academic exhibition design project (non-commercial). All architectural layouts, 3D models, lighting design, and WebGL presentation were produced for educational and portfolio demonstration purposes.
