import React from "react";
import { Canvas } from "@react-three/fiber";
import { Loader } from "@react-three/drei";
import Scene from "./components/Scene.jsx";
import SidePanel from "./components/SidePanel.jsx";
import LiveDashboard from "./components/LiveDashboard.jsx";
import EventLog from "./components/EventLog.jsx";
import VisibilityPanel from "./components/VisibilityPanel.jsx";
import { useLiveTelemetry } from "./hooks/useLiveTelemetry.js";
import { useTwinStore } from "./store/useTwinStore.js";

export default function App() {
  useLiveTelemetry();

  const theme = useTwinStore((state) => state.theme);
  const inspectionMode = useTwinStore((state) => state.inspectionMode);
  const explodedView = useTwinStore((state) => state.explodedView);
  const toggleTheme = useTwinStore((state) => state.toggleTheme);
  const toggleInspection = useTwinStore((state) => state.toggleInspection);
  const toggleExploded = useTwinStore((state) => state.toggleExploded);
  const resetCameraSignal = useTwinStore((state) => state.resetCameraSignal);
  const resetCamera = useTwinStore((state) => state.resetCamera);

  return (
    <main className={`app-shell ${theme}`}>
      <section className="viewer-stage">
        <header className="topbar">
          <div>
            <p className="eyebrow">Asset ID EV-001</p>
            <h1>Smart EV Bike Digital Twin</h1>
          </div>
          <div className="toolbar" aria-label="Viewer controls">
            <button className={inspectionMode ? "active" : ""} onClick={toggleInspection}>
              Inspect
            </button>
            <button className={explodedView ? "active" : ""} onClick={toggleExploded}>
              Explode
            </button>
            <button onClick={resetCamera}>Reset View</button>
            <button onClick={toggleTheme}>{theme === "day" ? "Night" : "Day"}</button>
          </div>
        </header>

        <div className="canvas-wrap">
          <Canvas
            shadows
            dpr={[1, 1.75]}
            camera={{ position: [6, 3.4, 6.4], fov: 45, near: 0.1, far: 100 }}
          >
            <Scene resetCameraSignal={resetCameraSignal} />
          </Canvas>
        </div>
      </section>

      <aside className="monitor-rail">
        <LiveDashboard />
        <SidePanel />
        <VisibilityPanel />
        <EventLog />
      </aside>
      <Loader />
    </main>
  );
}
