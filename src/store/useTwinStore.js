import { create } from "zustand";
import assetData from "../data/asset.json";

const nowTime = () => new Date().toLocaleTimeString();

const withUpdatedTime = (component) => ({
  ...component,
  visible: true,
  lastUpdated: nowTime()
});

const statusFromTelemetry = (temperature, health) => {
  if (health < 45 || temperature >= 78) return "critical";
  if (health < 70 || temperature >= 62) return "warning";
  return "normal";
};

export const useTwinStore = create((set, get) => ({
  asset: {
    ...assetData,
    components: assetData.components.map(withUpdatedTime)
  },
  selectedId: assetData.components[0].id,
  theme: "night",
  inspectionMode: true,
  explodedView: false,
  resetCameraSignal: 0,
  eventLog: [
    `${nowTime()} - Digital twin connected to mock telemetry stream`,
    `${nowTime()} - Smart EV Bike scene generated from JSON`
  ],

  selectComponent: (id) => set({ selectedId: id }),
  resetCamera: () => set((state) => ({ resetCameraSignal: state.resetCameraSignal + 1 })),
  toggleTheme: () => set((state) => ({ theme: state.theme === "night" ? "day" : "night" })),
  toggleInspection: () => set((state) => ({ inspectionMode: !state.inspectionMode })),
  toggleExploded: () => set((state) => ({ explodedView: !state.explodedView })),

  toggleComponentVisibility: (id) =>
    set((state) => ({
      asset: {
        ...state.asset,
        components: state.asset.components.map((component) =>
          component.id === id ? { ...component, visible: !component.visible } : component
        )
      }
    })),

  updateTelemetry: () => {
    const state = get();
    const targetIndex = Math.floor(Math.random() * state.asset.components.length);
    const updates = [];

    const components = state.asset.components.map((component, index) => {
      if (index !== targetIndex) return component;

      const temperature = Math.max(18, Math.min(86, component.temperature + Math.round(Math.random() * 12 - 5)));
      const health = Math.max(28, Math.min(99, component.health + Math.round(Math.random() * 8 - 4)));
      const battery = Math.max(0, Math.min(100, component.battery - Math.round(Math.random() * 2)));
      const status = component.status === "offline" && Math.random() > 0.7
        ? "normal"
        : statusFromTelemetry(temperature, health);
      const lastUpdated = nowTime();

      if (status !== component.status) {
        updates.push(`${lastUpdated} - ${component.name} moved to ${status}`);
      } else if (Math.random() > 0.45) {
        updates.push(`${lastUpdated} - ${component.name} health updated to ${health}%`);
      } else {
        updates.push(`${lastUpdated} - ${component.name} temperature is ${temperature}C`);
      }

      return { ...component, temperature, health, battery, status, lastUpdated };
    });

    set({
      asset: { ...state.asset, components },
      eventLog: [...updates, ...state.eventLog].slice(0, 8)
    });
  }
}));
