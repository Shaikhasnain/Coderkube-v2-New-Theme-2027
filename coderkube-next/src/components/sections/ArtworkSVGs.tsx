import type { HeroExpertiseItem } from "@/types/home";
import type { WayPrinciple } from "@/types/company";

export function HeroMiniOrbSvg() {
  return (
    <svg viewBox="0 0 80 60" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="miniOrb" cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#9aa7ff" />
          <stop offset="55%" stopColor="#364aff" />
          <stop offset="100%" stopColor="#1928b8" />
        </radialGradient>
      </defs>
      <polygon points="40,34 54,42 40,50 26,42" fill="#d9dff4" />
      <polygon points="26,42 40,50 40,56 26,48" fill="#c1c9e8" />
      <polygon points="54,42 40,50 40,56 54,48" fill="#dfe4f6" />
      <circle cx="40" cy="24" r="14" fill="url(#miniOrb)" />
    </svg>
  );
}

const ISO_TILES: Array<[number, number]> = [
  [180, 148],
  [138, 170],
  [222, 170],
  [96, 192],
  [180, 192],
  [264, 192],
  [138, 214],
  [222, 214],
];

export function HeroExpertiseSvg({ id }: { id: HeroExpertiseItem["id"] }) {
  switch (id) {
    case "web":
      return (
        <svg viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="htOrb1" cx="34%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#b4beff" />
              <stop offset="48%" stopColor="#4859ff" />
              <stop offset="100%" stopColor="#1928b5" />
            </radialGradient>
            <radialGradient id="htShad1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(36,56,255,.22)" />
              <stop offset="100%" stopColor="rgba(36,56,255,0)" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="238" rx="110" ry="26" fill="url(#htShad1)" />
          <g>
            {ISO_TILES.map(([x, y], i) => (
              <g key={i} transform={`translate(${x},${y})`}>
                <polygon
                  points="0,-18 32,0 0,18 -32,0"
                  fill="#ffffff"
                  stroke="#e4e8fb"
                  strokeWidth="1"
                />
                <polygon points="-32,0 0,18 0,48 -32,30" fill="#e6eaf9" />
                <polygon points="32,0 0,18 0,48 32,30" fill="#f3f5fe" />
              </g>
            ))}
          </g>
          <ellipse cx="180" cy="144" rx="46" ry="14" fill="rgba(24,38,160,.24)" />
          <circle cx="180" cy="98" r="56" fill="url(#htOrb1)" />
          <ellipse
            cx="160"
            cy="76"
            rx="16"
            ry="10"
            transform="rotate(-24 160 76)"
            fill="rgba(255,255,255,.55)"
          />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="htOrb2" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ffb18c" />
              <stop offset="52%" stopColor="#ff5a1f" />
              <stop offset="100%" stopColor="#b82e00" />
            </radialGradient>
            <radialGradient id="htShad2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(20,20,20,.16)" />
              <stop offset="100%" stopColor="rgba(20,20,20,0)" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="242" rx="116" ry="22" fill="url(#htShad2)" />
          <polygon points="180,148 292,202 180,256 68,202" fill="#e4e8fb" />
          <polygon points="68,202 180,256 180,266 68,212" fill="#cfd6f4" />
          <polygon points="292,202 180,256 180,266 292,212" fill="#f2f4fd" />
          <rect
            x="114"
            y="34"
            width="112"
            height="178"
            rx="22"
            fill="#141414"
            stroke="rgba(255,255,255,.25)"
            strokeWidth="2"
          />
          <rect x="124" y="50" width="92" height="146" rx="14" fill="#1e2238" />
          <rect x="134" y="64" width="72" height="44" rx="10" fill="#2438ff" />
          <path
            d="M144 82h42M144 94h28"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="134"
            y="118"
            width="72"
            height="22"
            rx="6"
            fill="rgba(255,255,255,.12)"
          />
          <rect
            x="134"
            y="148"
            width="72"
            height="22"
            rx="6"
            fill="rgba(255,255,255,.08)"
          />
          <circle cx="242" cy="96" r="34" fill="url(#htOrb2)" />
          <ellipse
            cx="230"
            cy="83"
            rx="9"
            ry="5"
            transform="rotate(-24 230 83)"
            fill="rgba(255,255,255,.5)"
          />
        </svg>
      );
    case "commerce":
      return (
        <svg viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="htOrb3" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#b4beff" />
              <stop offset="55%" stopColor="#2438ff" />
              <stop offset="100%" stopColor="#141e88" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="240" rx="114" ry="24" fill="rgba(36,56,255,.14)" />
          <rect
            x="64"
            y="54"
            width="232"
            height="156"
            rx="18"
            fill="#ffffff"
            stroke="#d5dcf7"
            strokeWidth="2"
          />
          <rect
            x="82"
            y="74"
            width="60"
            height="62"
            rx="10"
            fill="#eef0ff"
            stroke="#cfd6f7"
          />
          <rect
            x="150"
            y="74"
            width="60"
            height="62"
            rx="10"
            fill="#ffe6d9"
            stroke="#f7cab4"
          />
          <rect
            x="218"
            y="74"
            width="60"
            height="62"
            rx="10"
            fill="#e2efdc"
            stroke="#c3dec0"
          />
          <path
            d="M84 182 C126 180, 152 158, 192 162 C226 165, 248 142, 274 134"
            stroke="#ff5a1f"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="274" cy="134" r="7" fill="#2438ff" />
          <circle cx="268" cy="72" r="28" fill="url(#htOrb3)" />
        </svg>
      );
    case "design":
      return (
        <svg viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="htOrb4" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#c3ccff" />
              <stop offset="52%" stopColor="#2438ff" />
              <stop offset="100%" stopColor="#141d80" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="242" rx="112" ry="22" fill="rgba(20,20,20,.12)" />
          <rect
            x="76"
            y="54"
            width="144"
            height="154"
            rx="18"
            fill="#ffffff"
            stroke="#d5dcf7"
            strokeWidth="2"
          />
          <circle
            cx="148"
            cy="126"
            r="40"
            stroke="#2438ff"
            strokeOpacity=".22"
            strokeWidth="2"
            strokeDasharray="6 5"
          />
          <rect
            x="148"
            y="76"
            width="144"
            height="114"
            rx="18"
            fill="#141414"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="1.5"
          />
          <path
            d="M172 114h62M172 132h94M172 150h46"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="262" cy="116" r="32" fill="url(#htOrb4)" />
          <circle cx="104" cy="96" r="14" fill="#ff5a1f" />
        </svg>
      );
  }
}

export function BentoOrbitSvg() {
  return (
    <svg className="bt-orbit" viewBox="0 0 120 120" aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r="52"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="60"
        cy="60"
        r="34"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".45"
      />
      <circle cx="60" cy="8" r="3" fill="currentColor" />
    </svg>
  );
}

export function WayBlueprintSvg({ id }: { id: WayPrinciple["id"] }) {
  switch (id) {
    case "client-first":
      return (
        <svg viewBox="0 0 320 220" fill="none" aria-hidden="true">
          <circle
            cx="160"
            cy="110"
            r="82"
            stroke="rgba(255,255,255,.16)"
            strokeDasharray="4 6"
          />
          <circle cx="160" cy="110" r="54" stroke="#8b97ff" strokeWidth="1.5" />
          <circle cx="160" cy="110" r="26" fill="#2438ff" />
          <circle cx="160" cy="110" r="7" fill="#fff" />
          <circle cx="214" cy="110" r="5" fill="#ff5a1f" />
          <path
            d="M160 18V40M160 180V202M68 110H90M230 110H252"
            stroke="rgba(255,255,255,.28)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "agile":
      return (
        <svg viewBox="0 0 320 220" fill="none" aria-hidden="true">
          <path
            d="M60 110C60 72 95 48 135 48H185C225 48 260 72 260 110C260 148 225 172 185 172H135C95 172 60 148 60 110Z"
            stroke="rgba(255,255,255,.2)"
            strokeWidth="1.5"
          />
          <path
            d="M105 48H205"
            stroke="#2438ff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M115 172H205"
            stroke="#ff5a1f"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="105" cy="48" r="8" fill="#fff" />
          <circle cx="215" cy="110" r="9" fill="#2438ff" />
          <circle cx="115" cy="172" r="8" fill="#ff5a1f" />
          <text
            x="160"
            y="115"
            textAnchor="middle"
            fill="#8b97ff"
            fontSize="13"
            fontFamily="Inter Tight, sans-serif"
          >
            ITERATE · DEMO · SHIP
          </text>
        </svg>
      );
    case "tech":
      return (
        <svg viewBox="0 0 320 220" fill="none" aria-hidden="true">
          <rect
            x="64"
            y="38"
            width="84"
            height="62"
            rx="12"
            fill="rgba(255,255,255,.06)"
            stroke="rgba(255,255,255,.22)"
          />
          <rect x="172" y="38" width="84" height="62" rx="12" fill="#2438ff" />
          <rect
            x="64"
            y="120"
            width="84"
            height="62"
            rx="12"
            fill="rgba(255,255,255,.12)"
          />
          <rect
            x="172"
            y="120"
            width="84"
            height="62"
            rx="12"
            fill="rgba(255,255,255,.06)"
            stroke="rgba(255,255,255,.22)"
          />
          <circle
            cx="160"
            cy="110"
            r="14"
            fill="#ff5a1f"
            stroke="#141414"
            strokeWidth="4"
          />
          <path
            d="M90 69h32M198 69h32M90 151h32M198 151h32"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "qa":
      return (
        <svg viewBox="0 0 320 220" fill="none" aria-hidden="true">
          <rect
            x="74"
            y="34"
            width="172"
            height="152"
            rx="22"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="1.5"
          />
          <path
            d="M126 112l22 22 48-48"
            stroke="#8b97ff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="246" cy="48" r="16" fill="#ff5a1f" />
          <path
            d="M102 158h116"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "partnerships":
      return (
        <svg viewBox="0 0 320 220" fill="none" aria-hidden="true">
          <path
            d="M46 154 C96 154, 120 118, 160 112 C200 106, 224 64, 274 62"
            stroke="#8b97ff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M46 172 C108 172, 134 142, 180 138 C222 134, 248 104, 274 98"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <circle cx="274" cy="62" r="9" fill="#ff5a1f" />
          <circle cx="160" cy="112" r="6" fill="#fff" />
        </svg>
      );
  }
}
