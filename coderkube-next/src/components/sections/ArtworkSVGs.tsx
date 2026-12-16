"use client";

import { useId } from "react";
import type { HeroExpertiseItem } from "@/types/home";
import type { WayPrinciple } from "@/types/company";

export function HeroMiniOrbSvg() {
  const uid = useId().replace(/:/g, "");
  const gradId = `miniOrb-${uid}`;

  return (
    <svg viewBox="0 0 80 60" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#5cb2e1" />
          <stop offset="55%" stopColor="#178bcc" />
          <stop offset="100%" stopColor="#231e56" />
        </radialGradient>
      </defs>
      <polygon points="40,34 54,42 40,50 26,42" fill="#d8edf9" />
      <polygon points="26,42 40,50 40,56 26,48" fill="#bedef2" />
      <polygon points="54,42 40,50 40,56 54,48" fill="#e6f4fc" />
      <circle cx="40" cy="24" r="14" fill={`url(#${gradId})`} />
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
  const uid = useId().replace(/:/g, "");
  const orb1 = `htOrb1-${uid}`;
  const shad1 = `htShad1-${uid}`;
  const orb2 = `htOrb2-${uid}`;
  const shad2 = `htShad2-${uid}`;
  const orb3 = `htOrb3-${uid}`;
  const orb4 = `htOrb4-${uid}`;

  switch (id) {
    case "web":
      return (
        <svg viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id={orb1} cx="34%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#8ed0f4" />
              <stop offset="48%" stopColor="#178bcc" />
              <stop offset="100%" stopColor="#231e56" />
            </radialGradient>
            <radialGradient id={shad1} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(23,139,204,.22)" />
              <stop offset="100%" stopColor="rgba(23,139,204,0)" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="238" rx="110" ry="26" fill={`url(#${shad1})`} />
          <g>
            {ISO_TILES.map(([x, y], i) => (
              <g key={i} transform={`translate(${x},${y})`}>
                <polygon
                  points="0,-18 32,0 0,18 -32,0"
                  fill="#ffffff"
                  stroke="#d8edf9"
                  strokeWidth="1"
                />
                <polygon points="-32,0 0,18 0,48 -32,30" fill="#e2f1fa" />
                <polygon points="32,0 0,18 0,48 32,30" fill="#eff8fd" />
              </g>
            ))}
          </g>
          <ellipse cx="180" cy="144" rx="46" ry="14" fill="rgba(35,30,86,.22)" />
          <circle cx="180" cy="98" r="56" fill={`url(#${orb1})`} />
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
            <radialGradient id={orb2} cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#8ed0f4" />
              <stop offset="52%" stopColor="#5cb2e1" />
              <stop offset="100%" stopColor="#178bcc" />
            </radialGradient>
            <radialGradient id={shad2} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(20,20,20,.16)" />
              <stop offset="100%" stopColor="rgba(20,20,20,0)" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="242" rx="116" ry="22" fill={`url(#${shad2})`} />
          <polygon points="180,148 292,202 180,256 68,202" fill="#e2f1fa" />
          <polygon points="68,202 180,256 180,266 68,212" fill="#cae4f5" />
          <polygon points="292,202 180,256 180,266 292,212" fill="#eff8fd" />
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
          <rect x="124" y="50" width="92" height="146" rx="14" fill="#191a36" />
          <rect x="134" y="64" width="72" height="44" rx="10" fill="#178bcc" />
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
          <circle cx="242" cy="96" r="34" fill={`url(#${orb2})`} />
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
            <radialGradient id={orb3} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#8ed0f4" />
              <stop offset="55%" stopColor="#178bcc" />
              <stop offset="100%" stopColor="#231e56" />
            </radialGradient>
          </defs>
          <ellipse cx="180" cy="240" rx="114" ry="24" fill="rgba(23,139,204,.14)" />
          <rect
            x="64"
            y="54"
            width="232"
            height="156"
            rx="18"
            fill="#ffffff"
            stroke="#d4e7f5"
            strokeWidth="2"
          />
          <rect
            x="82"
            y="74"
            width="60"
            height="62"
            rx="10"
            fill="#eff8fd"
            stroke="#c9e3f5"
          />
          <rect
            x="150"
            y="74"
            width="60"
            height="62"
            rx="10"
            fill="#e8e7f2"
            stroke="#d3d1e6"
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
            stroke="#231e56"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="274" cy="134" r="7" fill="#178bcc" />
          <circle cx="268" cy="72" r="28" fill={`url(#${orb3})`} />
        </svg>
      );
    case "design":
      return (
        <svg viewBox="0 0 360 280" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id={orb4} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#8ed0f4" />
              <stop offset="52%" stopColor="#178bcc" />
              <stop offset="100%" stopColor="#231e56" />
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
            stroke="#d4e7f5"
            strokeWidth="2"
          />
          <circle
            cx="148"
            cy="126"
            r="40"
            stroke="#178bcc"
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
          <circle cx="262" cy="116" r="32" fill={`url(#${orb4})`} />
          <circle cx="104" cy="96" r="14" fill="#231e56" />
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
          <circle cx="160" cy="110" r="54" stroke="#5cb2e1" strokeWidth="1.5" />
          <circle cx="160" cy="110" r="26" fill="#178bcc" />
          <circle cx="160" cy="110" r="7" fill="#fff" />
          <circle cx="214" cy="110" r="5" fill="#5cb2e1" />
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
            stroke="#178bcc"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M115 172H205"
            stroke="#5cb2e1"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="105" cy="48" r="8" fill="#fff" />
          <circle cx="215" cy="110" r="9" fill="#178bcc" />
          <circle cx="115" cy="172" r="8" fill="#5cb2e1" />
          <text
            x="160"
            y="115"
            textAnchor="middle"
            fill="#5cb2e1"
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
          <rect x="172" y="38" width="84" height="62" rx="12" fill="#178bcc" />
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
            fill="#5cb2e1"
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
            stroke="#5cb2e1"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="246" cy="48" r="16" fill="#178bcc" />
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
            stroke="#5cb2e1"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M46 172 C108 172, 134 142, 180 138 C222 134, 248 104, 274 98"
            stroke="rgba(255,255,255,.22)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <circle cx="274" cy="62" r="9" fill="#178bcc" />
          <circle cx="160" cy="112" r="6" fill="#fff" />
        </svg>
      );
  }
}
