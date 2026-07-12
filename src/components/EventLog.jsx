import React from "react";
import { useTwinStore } from "../store/useTwinStore.js";

export default function EventLog() {
  const eventLog = useTwinStore((state) => state.eventLog);

  return (
    <section className="panel event-panel">
      <div className="panel-heading">
        <p className="eyebrow">Telemetry stream</p>
        <h2>Event Log</h2>
      </div>
      <ol className="event-log">
        {eventLog.map((event, index) => (
          <li key={`${event}-${index}`}>{event}</li>
        ))}
      </ol>
    </section>
  );
}
