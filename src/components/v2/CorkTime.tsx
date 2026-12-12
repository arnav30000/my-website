"use client";

import { useEffect, useState } from "react";

export function CorkTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Dublin", hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const interval = window.setInterval(tick, 30_000);
    return () => window.clearInterval(interval);
  }, []);
  return <span className="cork-time" aria-label={time ? `Local time in Cork, ${time}` : undefined}>{time}</span>;
}

