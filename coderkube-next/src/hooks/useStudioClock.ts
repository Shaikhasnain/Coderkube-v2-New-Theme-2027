"use client";

import { useEffect, useState } from "react";

export function useStudioClock(timezones: string[], suffix = ""): Record<string, string> {
  const [times, setTimes] = useState<Record<string, string>>({});
  const tzKey = timezones.join("|");

  useEffect(() => {
    const zones = tzKey ? tzKey.split("|") : [];
    if (zones.length === 0) return;

    const update = () => {
      const now = new Date();
      const next: Record<string, string> = {};
      zones.forEach((tz) => {
        next[tz] =
          now.toLocaleTimeString("en-GB", {
            timeZone: tz,
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
          }) + suffix;
      });
      setTimes((prev) => {
        const unchanged = zones.every((tz) => prev[tz] === next[tz]);
        return unchanged ? prev : next;
      });
    };

    update();
    const interval = window.setInterval(update, 15000);
    return () => window.clearInterval(interval);
  }, [tzKey, suffix]);

  return times;
}
