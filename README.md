# 3D Product Digital Twin Viewer with Live Status Panel

React + React Three Fiber digital twin assignment built with JavaScript only. The viewer renders a smart EV bike from JSON data, simulates live telemetry, and connects the 3D scene to a monitoring dashboard.

## Objective

Build a small 3D product or machine digital twin viewer that moves beyond marketing-style visualization into a functional 3D application with interaction, state, telemetry, and dashboard UI.

## Tech Stack

- Frontend: React with Vite
- 3D engine: React Three Fiber and Three.js
- Helpers: Drei
- Animation: GSAP
- State: Zustand
- Data: Local JSON with mock live updates
- Styling: Plain CSS, no TypeScript

## Implemented Requirements

- 3D asset viewer: Smart EV Bike scene with product body, wheels, frame, battery, motor, controller, sensors, floor grid, lights, shadows, and orbit camera controls.
- Minimum scene objects: 1 main product, 9 JSON-driven components, 5 sensor/status indicators, 1 environment/base, and camera controls.
- Component-based data: Scene is generated from `src/data/asset.json`.
- Object interaction: Click any component to select it, highlight it, show details, and smoothly focus the camera.
- Camera controls: Orbit inspection, reset camera view, and selected-component camera focus.
- Visibility controls: Toggle each component on or off from the visibility panel.
- Live status simulation: Mock telemetry updates every 2.5 seconds.
- Status visuals: Normal uses green indicators, warning uses orange, critical uses red blinking/pulsing, offline is dimmed, and selected parts glow.
- Dashboard: Total, normal, warning, critical, offline, and overall health KPIs.
- Event log: Shows live telemetry events such as health, temperature, and status changes.
- Presentation: Component reveal animation, smooth camera transitions, product inspection rotation, exploded view, and day/night theme toggle.

## Data Structure

Each component in `src/data/asset.json` contains:

- `id`
- `name`
- `type`
- `status`
- `temperature`
- `health`
- `battery`
- `position`
- `scale`
- `color`

Example:

```json
{
  "id": "BAT-001",
  "name": "Battery Pack",
  "type": "battery",
  "status": "normal",
  "temperature": 34,
  "health": 92,
  "battery": 84,
  "position": [-0.45, 0.55, 0],
  "scale": [1.15, 0.42, 0.5],
  "color": "#38bdf8"
}
```

## Architecture

- Framework: The project is built with React, Vite, React Three Fiber, Drei, GSAP, and Zustand.
- Data source: The 3D digital twin is generated from JSON data stored in `src/data/asset.json`.
- Component data: Each JSON component contains its ID, name, type, status, temperature, health, battery value, position, scale, and color.
- Main layout: `src/App.jsx` handles the main application layout, 3D canvas, dashboard rail, and global controls.
- 3D scene: `src/components/Scene.jsx` manages lighting, camera controls, environment, grid floor, and smooth camera focus behavior.
- Product model: `src/components/DigitalTwin.jsx` builds the EV bike model and product structure.
- Interactive parts: `src/components/TwinPart.jsx` renders each clickable component with status colors, selected highlight, offline dimming, and telemetry indicators.
- State management: `src/store/useTwinStore.js` manages selected components, telemetry updates, component visibility, dashboard values, event logs, theme mode, inspection mode, exploded view, and camera reset actions.
- Live telemetry: `src/hooks/useLiveTelemetry.js` simulates updates for component health, temperature, battery, and status every 2.5 seconds.
- Dashboard UI: The dashboard is split into components for KPIs, selected component details, visibility controls, and event logs.

## Performance Notes

- FPS target: 60 FPS on modern desktop browsers, with graceful fallback around 30 FPS on lower-powered devices.
- Current optimization: Primitive geometry keeps the scene lightweight, shadows are limited, device pixel ratio is capped, and telemetry updates only mutate small component state.
- Model size reduction: For GLB/GLTF assets, reduce polygon count, remove hidden geometry, use shared materials, compress textures, and export only needed animation clips.
- Scaling from 1 product to 100 products: Keep one selected/high-detail asset active, lazy load nearby or selected assets, aggregate telemetry outside React render loops, and avoid updating all meshes every tick.
- Use instancing when many repeated parts exist, such as bolts, sensors, parking bays, pallets, racks, or indicator lights.
- Use LOD when a product can be viewed at multiple distances and far-away details do not need full geometry.
- Use compressed textures such as KTX2/Basis for production materials.
- Use Draco or Meshopt compression for large GLB files.
- Use mesh merging for static non-interactive geometry like base frames or decorative shells.
- Use lazy loading for heavy product models, historical telemetry, and non-visible assets.
