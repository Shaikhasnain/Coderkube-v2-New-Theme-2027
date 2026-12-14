import { CLIENT_NAMES } from "@/data/site";
import { Marquee } from "@/components/chrome/Marquee";

export function ClientsMarqueeSection() {
  return (
    <section className="px-0 pt-0 pb-[clamp(56px,7.5vh,96px)]">
      <div className="flex flex-wrap items-center justify-between gap-[10px] px-[5vw] pb-[10px]">
        <p className="text-[15px] text-mute">
          Recognized by leading clients worldwide
        </p>
        <span className="text-[12px] uppercase tracking-[0.04em] text-mute">
          India · UK · US · Europe · Australia
        </span>
      </div>
      <Marquee items={CLIENT_NAMES} speedDirection={1} variant="small" />
    </section>
  );
}
