import React from "react";
import { useMemo } from "react";
import { useTwinStore } from "../store/useTwinStore.js";

export default function LiveDashboard() {
  const components = useTwinStore((state) => state.asset.components);

  const kpis = useMemo(() => {
    const total = components.length;
    const counts = components.reduce(
      (acc, component) => {
        acc[component.status] += 1;
        return acc;
      },
      { normal: 0, warning: 0, critical: 0, offline: 0 }
    );
    const health = Math.round(components.reduce((sum, component) => sum + component.health, 0) / total);
    return { total, health, ...counts };
  }, [components]);

  return (
    <section className="panel">
      <div className="panel-heading">
        <p className="eyebrow">Live status</p>
        <h2>Dashboard</h2>
      </div>
      <div className="kpi-grid">
        <article><span>Total</span><strong>{kpis.total}</strong></article>
        <article><span>Normal</span><strong>{kpis.normal}</strong></article>
        <article><span>Warning</span><strong>{kpis.warning}</strong></article>
        <article><span>Critical</span><strong>{kpis.critical}</strong></article>
        <article><span>Offline</span><strong>{kpis.offline}</strong></article>
        <article><span>Health</span><strong>{kpis.health}%</strong></article>
      </div>
    </section>
  );
}
