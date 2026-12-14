import type React from "react";

export function setPointerVars(
  event: React.MouseEvent<HTMLElement> | React.PointerEvent<HTMLElement>,
  prefix: "" | "s" | "m" = ""
) {
  const el = event.currentTarget;
  const r = el.getBoundingClientRect();
  const keyX = prefix ? `--${prefix}x` : "--x";
  const keyY = prefix ? `--${prefix}y` : "--y";
  el.style.setProperty(keyX, `${event.clientX - r.left}px`);
  el.style.setProperty(keyY, `${event.clientY - r.top}px`);
}
