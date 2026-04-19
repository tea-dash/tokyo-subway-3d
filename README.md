# Tokyo Subway · 3D Map

An interactive 3D visualization of Tokyo's entire subway system — all 13 lines (9 Tokyo Metro + 4 Toei) and 285+ stations — rendered as colored tubes at varying elevations to create the layered "3D noodle" effect made popular by viral metro map renders (inspired by [this 3D Chongqing metro post](https://x.com/XH_Lee23/status/2045006107366900131)).

Built with vanilla JavaScript and [Three.js](https://threejs.org/) (loaded via import map from a CDN — zero build step required).

## Features

- **All 13 lines** with their official Tokyo Metro / Toei colors and line letters (G, M, H, T, C, Y, Z, N, F, A, I, S, E)
- **Real geographic coordinates** for every station, projected to a local 3D scene
- **3D tube geometry** with smooth Catmull–Rom spline interpolation, glow underlayers, and end caps
- **Layered elevations** — each line sits at a different height so crossings look like an exposed pasta bowl, à la the Chongqing inspiration
- **Interchange connectors** — vertical white columns join stations served by lines at different elevations
- **Hover tooltips & info panel** — point at any station to see its English / Japanese name and every line that serves it
- **Legend with toggles** — click a line in the legend to hide/show it; hover to spotlight that line and dim the rest
- **Auto-rotate when idle** — gentle camera orbit when the user stops interacting
- **Major hub & terminal labels** with crisp HTML overlays via `CSS2DRenderer`
- **Soft shadows, ACES tone mapping, and atmospheric fog** for cinematic feel

## Run locally

This is a static site — any file server will do:

```bash
python3 -m http.server 8765
# then open http://127.0.0.1:8765
```

Or with Node:

```bash
npx serve .
```

> Opening `index.html` directly via `file://` will not work because the project uses ES module imports.

## Controls

| Action       | Result            |
| ------------ | ----------------- |
| Drag         | Rotate camera     |
| Scroll       | Zoom in / out     |
| Right-drag   | Pan               |
| Hover        | Station info      |
| Click legend | Toggle line       |
| Hover legend | Spotlight line    |

## Project structure

```
index.html       Markup + UI overlays + import map
styles.css       Glassmorphism panels, legend, tooltip, loader
subway-data.js   Line/station dataset (lat/lng) + projection helper
main.js          Three.js scene, tubes, stations, interactivity
```

## Notes on the data

Station coordinates come from publicly known geographic positions of Tokyo's subway stations. Each line is rendered as a single smooth tube along its station sequence — for short branches (e.g. Marunouchi's Honancho branch, the Oedo loop's Tochomae return) only the main route is drawn for clarity. Elevations are stylistic, not geological — they exist purely to give each line its own visible "lane" in 3D space.
