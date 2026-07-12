import { useEffect } from "react";
import { useTwinStore } from "../store/useTwinStore.js";

export function useLiveTelemetry() {
  const updateTelemetry = useTwinStore((state) => state.updateTelemetry);

  useEffect(() => {
    const intervalId = window.setInterval(updateTelemetry, 2500);
    return () => window.clearInterval(intervalId);
  }, [updateTelemetry]);
}
