import React from "react";
import { useTwinStore } from "../store/useTwinStore.js";

export default function SidePanel() {
  const selectedId = useTwinStore((state) => state.selectedId);
  const component = useTwinStore((state) => state.asset.components.find((item) => item.id === selectedId));

  if (!component) return null;

  return (
    <section className="panel detail-panel">
      <div className="panel-heading">
        <p className="eyebrow">Selected component</p>
        <h2>{component.name}</h2>
      </div>
      <dl className="detail-list">
        <div><dt>Component ID</dt><dd>{component.id}</dd></div>
        <div><dt>Type</dt><dd>{component.type}</dd></div>
        <div><dt>Status</dt><dd className={`status ${component.status}`}>{component.status}</dd></div>
        <div><dt>Temperature</dt><dd>{component.temperature}C</dd></div>
        <div><dt>Battery</dt><dd>{component.battery}%</dd></div>
        <div><dt>Health</dt><dd>{component.health}%</dd></div>
        <div><dt>Last updated</dt><dd>{component.lastUpdated}</dd></div>
      </dl>
    </section>
  );
}
