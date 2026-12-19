import type { ReactNode } from "react";

export type ChannelIconId =
  | "whatsapp"
  | "instagram"
  | "shopify"
  | "zoho"
  | "messenger"
  | "telegram";

export interface FloatingIconConfig {
  id: ChannelIconId;
  label: string;
  /** Tailwind positioning classes relative to the showcase wrapper */
  positionClass: string;
  /** Tile dimensions */
  sizeClass: string;
  /** Final resting rotation in degrees */
  rotate: number;
  /** Initial fly-in offset (px) */
  initialOffset: { x: number; y: number; rotate: number };
  /** Staggered entrance delay (s) */
  delay: number;
  /** Ambient float period (s) */
  floatDuration: number;
  /** Scroll parallax vertical drift (px) */
  parallaxY: number;
  /** Subtle white ring/shadow style */
  render: () => ReactNode;
}

function WhatsAppMark() {
  return (
    <div className="w-full h-full rounded-[24%] bg-[#25D366] flex items-center justify-center shadow-[0_18px_38px_-10px_rgba(37,211,102,0.55),0_4px_12px_rgba(0,0,0,0.08)] ring-1 ring-white/40">
      <svg viewBox="0 0 32 32" className="w-[62%] h-[62%] fill-white" aria-hidden>
        <path d="M16.01 4C9.38 4 4 9.37 4 15.99c0 2.12.55 4.19 1.6 6.02L4 28l6.17-1.61A11.96 11.96 0 0 0 16.01 28C22.63 28 28 22.62 28 16S22.63 4 16.01 4Zm0 21.82c-1.85 0-3.66-.5-5.24-1.44l-.38-.22-3.66.96.98-3.57-.25-.37a9.77 9.77 0 0 1-1.51-5.19c0-5.41 4.41-9.81 9.83-9.81 5.42 0 9.82 4.4 9.82 9.81s-4.4 9.83-9.59 9.83Zm5.38-7.35c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.96-.93 1.15-.17.2-.34.22-.64.07-.29-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.3-.02-.46.13-.6.13-.13.29-.35.44-.52.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.91-2.19-.24-.58-.48-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.29-1.03 1.01-1.03 2.46 0 1.45 1.06 2.85 1.2 3.05.15.2 2.08 3.17 5.03 4.45.7.3 1.25.49 1.68.62.71.23 1.35.19 1.86.12.57-.09 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.56-.35Z" />
      </svg>
    </div>
  );
}

function InstagramMark() {
  return (
    <div
      className="w-full h-full rounded-[24%] flex items-center justify-center shadow-[0_18px_38px_-10px_rgba(225,48,108,0.52),0_4px_12px_rgba(0,0,0,0.08)] ring-1 ring-white/40"
      style={{
        background:
          "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
      }}
    >
      <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" aria-hidden>
        <rect
          x="5.5"
          y="5.5"
          width="21"
          height="21"
          rx="6"
          stroke="white"
          strokeWidth="2.5"
        />
        <circle cx="16" cy="16" r="5" stroke="white" strokeWidth="2.5" />
        <circle cx="22.4" cy="9.6" r="1.5" fill="white" />
      </svg>
    </div>
  );
}

function ShopifyMark() {
  return (
    <div className="w-full h-full rounded-[24%] bg-[#95BF47] flex items-center justify-center shadow-[0_18px_38px_-10px_rgba(120,164,47,0.55),0_4px_12px_rgba(0,0,0,0.08)] ring-1 ring-white/40">
      <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" aria-hidden>
        <path
          d="M12.8 9.2c0-2 1.4-3.4 3.2-3.4s3.2 1.4 3.2 3.4"
          fill="none"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M8.5 10.2h15l1.6 15.2a1.6 1.6 0 0 1-1.6 1.8H8.5a1.6 1.6 0 0 1-1.6-1.8l1.6-15.2Z"
          fill="white"
          fillOpacity="0.96"
        />
        <path
          d="M18.8 15.6c-.5-.6-1.3-.9-2.2-.9-1.1 0-1.9.5-1.9 1.3 0 .8.6 1.1 1.7 1.4 1.6.4 2.8 1 2.8 2.6 0 1.8-1.4 2.8-3.4 2.8-1.4 0-2.5-.5-3.2-1.3l1.1-1.5c.6.6 1.3 1 2.2 1 .9 0 1.5-.4 1.5-1 0-.7-.6-1-1.6-1.3-1.6-.4-2.9-1-2.9-2.7 0-1.6 1.3-2.9 3.5-2.9 1.2 0 2.2.4 2.9 1l-.5 1.5Z"
          fill="#5E8E3E"
        />
      </svg>
    </div>
  );
}

function ZohoMark() {
  return (
    <div className="w-full h-full rounded-[24%] bg-white flex items-center justify-center shadow-[0_18px_38px_-10px_rgba(20,21,23,0.18),0_4px_12px_rgba(0,0,0,0.06)] ring-1 ring-black/5">
      <svg viewBox="0 0 36 36" className="w-[74%] h-[74%]" aria-hidden>
        <g transform="rotate(-8 11 11)">
          <rect x="4" y="4" width="12.5" height="12.5" rx="3" fill="#E42527" />
          <text
            x="10.25"
            y="13.5"
            textAnchor="middle"
            fill="white"
            fontSize="8.8"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            Z
          </text>
        </g>
        <g transform="rotate(6 25 11)">
          <rect x="19" y="4.5" width="12.5" height="12.5" rx="3" fill="#226DB4" />
          <text
            x="25.25"
            y="14"
            textAnchor="middle"
            fill="white"
            fontSize="8.8"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            O
          </text>
        </g>
        <g transform="rotate(5 11 25)">
          <rect x="4.5" y="19" width="12.5" height="12.5" rx="3" fill="#089949" />
          <text
            x="10.75"
            y="28.5"
            textAnchor="middle"
            fill="white"
            fontSize="8.8"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            H
          </text>
        </g>
        <g transform="rotate(-6 25 25)">
          <rect x="19.5" y="19" width="12.5" height="12.5" rx="3" fill="#F9B21D" />
          <text
            x="25.75"
            y="28.5"
            textAnchor="middle"
            fill="white"
            fontSize="8.8"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            O
          </text>
        </g>
      </svg>
    </div>
  );
}

function MessengerMark() {
  return (
    <div
      className="w-full h-full rounded-[24%] flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(0,132,255,0.45),0_4px_10px_rgba(0,0,0,0.08)] ring-1 ring-white/40"
      style={{
        background: "linear-gradient(215deg, #FF6CAB 0%, #A033FF 45%, #0099FF 100%)",
      }}
    >
      <svg viewBox="0 0 32 32" className="w-[62%] h-[62%] fill-white" aria-hidden>
        <path d="M16 4.5C9.4 4.5 4.2 9.2 4.2 15.2c0 3.4 1.6 6.4 4.2 8.4V28l4.1-2.2c1.1.3 2.3.5 3.5.5 6.6 0 11.8-4.7 11.8-10.8S22.6 4.5 16 4.5Zm1.2 14.5-3-3.2-5.9 3.2 6.5-6.9 3.1 3.2 5.8-3.2-6.5 6.9Z" />
      </svg>
    </div>
  );
}

function TelegramMark() {
  return (
    <div className="w-full h-full rounded-[24%] bg-[#26A5E4] flex items-center justify-center shadow-[0_14px_30px_-8px_rgba(38,165,228,0.48),0_4px_10px_rgba(0,0,0,0.08)] ring-1 ring-white/40">
      <svg viewBox="0 0 32 32" className="w-[60%] h-[60%] fill-white" aria-hidden>
        <path d="M26.5 6.8 4.9 15.1c-1.5.6-1.5 1.4-.3 1.8l5.5 1.7 12.8-8.1c.6-.4 1.2-.2.7.2L13.3 20l-.4 5.7c.6 0 .8-.3 1.1-.6l2.7-2.6 5.6 4.1c1 .6 1.8.3 2-.9l3.6-17.1c.4-1.5-.6-2.2-1.4-1.8Z" />
      </svg>
    </div>
  );
}

export const HERO_FLOATING_ICONS: FloatingIconConfig[] = [
  {
    id: "shopify",
    label: "Shopify",
    positionClass: "hidden md:block md:-left-10 lg:-left-20 top-10 lg:top-12",
    sizeClass: "w-14 h-14 lg:w-16 lg:h-16",
    rotate: -12,
    initialOffset: { x: -160, y: -90, rotate: -38 },
    delay: 0.16,
    floatDuration: 5.4,
    parallaxY: -46,
    render: () => <ShopifyMark />,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    positionClass: "hidden md:block md:-left-6 lg:-left-14 bottom-44 lg:bottom-52",
    sizeClass: "w-16 h-16 lg:w-[70px] lg:h-[70px]",
    rotate: -9,
    initialOffset: { x: -180, y: 80, rotate: 24 },
    delay: 0.24,
    floatDuration: 6.2,
    parallaxY: -64,
    render: () => <WhatsAppMark />,
  },
  {
    id: "zoho",
    label: "Zoho",
    positionClass: "hidden md:block md:-right-10 lg:-right-20 top-8 lg:top-10",
    sizeClass: "w-14 h-14 lg:w-16 lg:h-16",
    rotate: 11,
    initialOffset: { x: 160, y: -100, rotate: 42 },
    delay: 0.2,
    floatDuration: 5.8,
    parallaxY: -50,
    render: () => <ZohoMark />,
  },
  {
    id: "instagram",
    label: "Instagram",
    positionClass: "hidden md:block md:-right-6 lg:-right-16 bottom-32 lg:bottom-40",
    sizeClass: "w-16 h-16 lg:w-[70px] lg:h-[70px]",
    rotate: 9,
    initialOffset: { x: 185, y: 75, rotate: -28 },
    delay: 0.3,
    floatDuration: 6.6,
    parallaxY: -68,
    render: () => <InstagramMark />,
  },
  {
    id: "messenger",
    label: "Messenger",
    positionClass: "hidden xl:block -left-28 top-36",
    sizeClass: "w-11 h-11",
    rotate: 14,
    initialOffset: { x: -130, y: -20, rotate: -30 },
    delay: 0.38,
    floatDuration: 4.8,
    parallaxY: -36,
    render: () => <MessengerMark />,
  },
  {
    id: "telegram",
    label: "Telegram",
    positionClass: "hidden xl:block -right-28 top-48",
    sizeClass: "w-11 h-11",
    rotate: -14,
    initialOffset: { x: 130, y: -15, rotate: 32 },
    delay: 0.42,
    floatDuration: 5.1,
    parallaxY: -40,
    render: () => <TelegramMark />,
  },
];

