# Insight.IO Dashboard

ERIC Robotics FSD Assignment .

>  full dashboard UI with static video, view toggle, draggable PiP, zoom, and responsive layout.

---

## Assignment summary

Build a dashboard that matches the provided demo GIF/screenshots with:


| Requirement       | work                       |
| ----------------- | -------------------------- |
| Camera view       | Static `video`             |
| Map view          | Static PCD file            |
| Layout & controls | UI interactions            |
| Self-hosted       | Vite dev server            |
| Responsive        | Mobile/desktop breakpoints |


**Evaluation focus:** design accuracy, code quality, UX.

---

## Design reference

Study these views before coding (screenshots from the assignment demo):


| View                   | What to match                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| **Camera View (main)** | Full-screen video; small map thumbnail bottom-left; header overlays; right-side e-stop + D-pad   |
| **Map View (main)**    | Full-screen 3D PCD; small camera thumbnail bottom-left with “Click to enter camera view” overlay |
| **Shared chrome**      | Dark left sidebar, top status/telemetry bar, AUTO/MANUAL mode toggle, INITIATE button            |


**Key interactions from the demo:**

1. **Toggle primary view** — click the bottom-left thumbnail to swap Camera ↔ Map (main area and thumbnail swap roles).
2. **Draggable thumbnail** — the PiP window can be repositioned on screen.
3. **Zoom slider** — vertical `+` / `-` control beside the thumbnail (map/camera zoom).
4. **Mode toggle** — AUTO / MANUAL segmented control (visual state only in Phase 1).
5. **D-pad** — W/A/S/D labels; keyboard hints (visual + optional key handlers in Phase 1).

---

## Tech stack


| Layer              | Choice                            | Why                                                                                         |
| ------------------ | --------------------------------- | ------------------------------------------------------------------------------------------- |
| Framework          | **React 19** + **TypeScript**     | Already scaffolded; component-friendly for modular UI                                       |
| Build / dev server | **Vite**                          | Fast HMR, easy self-hosting via `npm run build` + `npm run preview`                         |
| Styling            | **CSS Modules** or plain CSS      | Match design without heavy UI library; keep commits focused                                 |
| Map                | Static PCD in `public/assets/map` | Matches assignment; no network dependency                                                   |
| Camera (Phase 1)   | HTML `<video>` + MP4 from gist    | Offline playback, loops like live feed                                                      |
| 3D                 | Three.js                          | Per [gist resource links](https://gist.github.com/Zeraphu/681ec28e49cbdfeabb03a784ce838ff1) |


---

## Project structure

### Current (scaffold only)

```
eric_assignment/
├── public/
│   ├── favicon.svg
|   ├── assets/
│      ├── video/
│      │   └── warehouse-feed.mp4  ( if not present put a MP4 video to play with same name)
│      └── map/
│          └── obj.pcd        # 3D pcd file
│   
├── src/
|   ├── App.tsx          # placeholder
│   ├── App.css          # Dashboard
│   ├── main.tsx
│   ├── components  
|       ├── controls        # control panel
│       ├── header          # header
│       ├── layout          # dashboard layout
│       ├── overlay         # screen overlay
│       ├── sidebar         # sidebar menu
│       ├── views           # camera view and mapview adn 3d mapview
│   ├── App.css             
│   ├── main.tsx
│   ├── index.css
│  
├── index.html
├── package.json
├── vite.config.ts
└── README.md            # this file
```

## Setup (local development)

**Prerequisites:** Node.js 18+ and npm.

```bash
# Install dependencies
npm install


npm run dev
```

Open the URL printed in the terminal (default `http://localhost:5173`).

```bash
# Production build (self-hosted static files)
npm run build
npm run preview


## Approach notes

- **Phase 1 prioritizes UI fidelity** with static media so layout, toggle, and drag interactions can be reviewed independently of ROS setup.
- **Component boundaries** follow the layout regions in the demo (sidebar, header, main view, overlay, controls) for maintainability.
- **State** is kept minimal: `primaryView: 'camera' | 'map'`, `controlMode: 'auto' | 'manual'`, PiP position, zoom level.
- **ROS integration** is deferred behind source interfaces so the same UI works offline for graders who may not run ROS.

---
```

