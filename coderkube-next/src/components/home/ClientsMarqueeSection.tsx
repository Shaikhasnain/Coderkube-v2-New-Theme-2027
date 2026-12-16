"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENT_LOGOS } from "@/data/site";
import type { ClientLogoItem, ClientMarkShape } from "@/types/site";
import { BrandCube } from "@/components/ui/BrandCube";
import { cn } from "@/utils/cn";

const GRID_SLOT_COUNT = 12;
const SWAP_INTERVAL_MS = 2200;
const FADE_OUT_MS = 300;

function ClientEmblem({ shape }: { shape: ClientMarkShape }) {
  switch (shape) {
    case "cube":
      return (
        <BrandCube
          monochrome
          className="h-[18px] w-[18px] text-ink transition-colors duration-300 group-hover:text-accent"
          size={18}
        />
      );
    case "ring":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-ink transition-colors duration-300 group-hover:text-accent"
        >
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      );
    case "prism":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-ink transition-colors duration-300 group-hover:text-accent"
        >
          <path
            d="M12 3.5L20.5 18.5H3.5L12 3.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 3.5V18.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "spark":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-ink transition-colors duration-300 group-hover:text-accent"
        >
          <path
            d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5L9.7 14.3L2.5 12L9.7 9.7L12 2.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case "hex":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-ink transition-colors duration-300 group-hover:text-accent"
        >
          <path
            d="M12 2.8L19.8 7.3V16.7L12 21.2L4.2 16.7V7.3L12 2.8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "grid":
      return (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-ink transition-colors duration-300 group-hover:text-accent"
        >
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" fill="currentColor" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" fill="currentColor" opacity="0.45" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" fill="currentColor" opacity="0.45" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" fill="currentColor" />
        </svg>
      );
  }
}

export function ClientsMarqueeSection() {
  const [slots, setSlots] = useState<ClientLogoItem[]>(() =>
    CLIENT_LOGOS.slice(0, GRID_SLOT_COUNT)
  );
  const [fadingSlots, setFadingSlots] = useState<Record<number, boolean>>({});
  const lastSlotRef = useRef<number>(-1);
  const slotsRef = useRef<ClientLogoItem[]>(slots);
  slotsRef.current = slots;

  useEffect(() => {
    if (CLIENT_LOGOS.length <= GRID_SLOT_COUNT) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const activeTimeouts = new Set<number>();

    const triggerSlotSwap = () => {
      const current = slotsRef.current;
      const visibleIds = new Set(current.map((item) => item.id));
      const reserve = CLIENT_LOGOS.filter((item) => !visibleIds.has(item.id));
      if (reserve.length === 0) return;

      let targetSlot = Math.floor(Math.random() * current.length);
      if (current.length > 1 && targetSlot === lastSlotRef.current) {
        targetSlot = (targetSlot + 1 + Math.floor(Math.random() * (current.length - 1))) % current.length;
      }
      lastSlotRef.current = targetSlot;

      const nextClient = reserve[Math.floor(Math.random() * reserve.length)];
      if (!nextClient) return;

      setFadingSlots((prev) => ({ ...prev, [targetSlot]: true }));

      const swapTimer = window.setTimeout(() => {
        setSlots((prev) => {
          const next = [...prev];
          next[targetSlot] = nextClient;
          return next;
        });
        setFadingSlots((prev) => {
          if (!prev[targetSlot]) return prev;
          const copy = { ...prev };
          delete copy[targetSlot];
          return copy;
        });
        activeTimeouts.delete(swapTimer);
      }, FADE_OUT_MS);

      activeTimeouts.add(swapTimer);
    };

    const interval = window.setInterval(triggerSlotSwap, SWAP_INTERVAL_MS);

    return () => {
      window.clearInterval(interval);
      activeTimeouts.forEach((id) => window.clearTimeout(id));
      activeTimeouts.clear();
    };
  }, []);

  return (
    <section className="px-0 pt-0 pb-[clamp(56px,7.5vh,96px)]">
      <div className="flex flex-wrap items-center justify-between gap-[10px] px-[5vw] pb-[14px]">
        <p className="text-[15px] text-mute">
          Recognized by leading clients worldwide
        </p>
        <span className="text-[12px] uppercase tracking-[0.04em] text-mute">
          India · UK · US · Europe · Australia
        </span>
      </div>

      <div className="px-[5vw]">
        <ul
          data-client-grid
          aria-label="Selected global clients"
          className="grid grid-cols-6 gap-px overflow-hidden rounded-[18px] border border-line bg-line max-[1140px]:grid-cols-4 max-[680px]:grid-cols-2"
        >
          {slots.map((client, index) => {
            const isFading = Boolean(fadingSlots[index]);
            return (
              <li
                key={index}
                data-client-slot={index}
                data-client-id={client.id}
                className="group relative flex min-h-[124px] flex-col justify-between bg-paper px-[18px] py-[18px] transition-colors duration-300 hover:bg-surface-soft max-[680px]:min-h-[108px] max-[680px]:px-[14px] max-[680px]:py-[14px]"
              >
                <div
                  className={cn(
                    "flex h-full flex-col justify-between gap-4 transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform]",
                    isFading
                      ? "translate-y-[4px] scale-[0.97] opacity-0"
                      : "translate-y-0 scale-100 opacity-100"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <ClientEmblem shape={client.shape} />
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-mute">
                      {client.sector}
                    </span>
                  </div>

                  <span className="font-semibold tracking-[-0.03em] text-ink text-[17px] leading-[1.2] max-[1280px]:text-[15.5px] max-[680px]:text-[14.5px]">
                    {client.name}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
