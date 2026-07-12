import React from "react";
import { useTwinStore } from "../store/useTwinStore.js";

export default function VisibilityPanel() {
  const components = useTwinStore((state) => state.asset.components);
  const toggleComponentVisibility = useTwinStore((state) => state.toggleComponentVisibility);

  return (
    <section className="panel">
      <div className="panel-heading">
        <p className="eyebrow">Scene layers</p>
        <h2>Visibility</h2>
      </div>
      <div className="visibility-list">
        {components.map((component) => (
          <label key={component.id}>
            <input
              type="checkbox"
              checked={component.visible}
              onChange={() => toggleComponentVisibility(component.id)}
            />
            <span>{component.name}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
