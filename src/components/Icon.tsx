import type { ReactElement } from "react";

// Set ikon inline (SVG) konsisten: stroke 1.8, bergaya industrial.
const P: Record<string, ReactElement> = {
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm5.8 14.06c-.25.7-1.45 1.34-2 1.4-.52.06-1.18.09-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.3-5-4.34-5.15-4.55-.15-.2-1.23-1.64-1.23-3.13 0-1.5.78-2.22 1.06-2.52.28-.3.6-.38.8-.38l.58.01c.19 0 .43-.07.67.5.25.6.85 2.07.92 2.22.08.15.13.33.03.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.15 1.02 2.12 1.34 2.42 1.49.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.12.08.72-.17 1.4Z"
    />
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  shield: <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2.2 2.2L15.5 10" />,
  clock: <path d="M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  truck: <path d="M2 6h11v10H2zM13 9h4l4 4v3h-8zM6 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01" />,
  map: <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  tools: <path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6Z" />,
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" />,
  chat: <path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5" />,
  gear: <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7-3 2-1-1-3-2.3.3a7 7 0 0 0-1.4-1.4L16.6 4l-3-1-1 2a7 7 0 0 0-2 0l-1-2-3 1 .3 2.3A7 7 0 0 0 5.5 7.7L3 7l-1 3 2 1a7 7 0 0 0 0 2l-2 1 1 3 2.3-.3c.4.5.9 1 1.4 1.4L7 20l3 1 1-2a7 7 0 0 0 2 0l1 2 3-1-.3-2.3c.5-.4 1-.9 1.4-1.4L21 17l-1-3-2-1a7 7 0 0 0 0-1Z" />,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" />,
  building: <path d="M4 21V5l8-2v18M12 9h8v12M7 9h2M7 13h2M7 17h2M15 13h2M15 17h2M4 21h16" />,
  road: <path d="M8 3 4 21M16 3l4 18M12 4v3m0 4v3m0 4v2" />,
  factory: <path d="M3 21V10l6 3V10l6 3V6h3v15zM7 17h2m3 0h2m3 0h1" />,
  pickaxe: <path d="M14 10 4 20m5-14c3-3 8-2 11 1-1-1-3-1-4 0l-1 1-6-2ZM9 6l2 6" />,
  warehouse: <path d="M3 21V9l9-5 9 5v12M7 21v-7h10v7M7 17h10" />,
  anchor: <path d="M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm0 0v13M5 14c0 4 3 7 7 7s7-3 7-7M3 14h4m10 0h4M8 11h8" />,
  hardhat: <path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 5v6M9 6.5V11m6-4.5V11" />,
  book: <path d="M5 4h8a4 4 0 0 1 4 4v13H9a4 4 0 0 1-4-4zM9 4v13" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
  pin: <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  help: <path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.2-1.5 2.4M12 17.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />,
  users: <path d="M16 20v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm9 9v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8" />,
  box: <path d="m12 3 8 4v10l-8 4-8-4V7zM4 7l8 4m0 0 8-4m-8 4v10" />,
  // ikon alat (disederhanakan)
  forklift: <path d="M4 19a2 2 0 1 0 0-.01M14 19a2 2 0 1 0 0-.01M6 18h6M3 17V9h6l2 4v4M12 17h2M16 3v16M16 8h5M16 14h5" />,
  crane: <path d="M4 21V9l9-6 7 4M4 13h9M16 7v8M16 15l-1 3h3zM3 21h8" />,
  excavator: <path d="M3 18h12M4 18v-4h8v4M7 14V10h4l1 4M11 10l5-6 4 3-3 4M17 11v5l2 2" />,
  bulldozer: <path d="M3 18h13M4 18v-4h9v4M7 14v-4h4l2 4M16 7v11M16 8h4v8h-4" />,
  roller: <path d="M3 20a3 3 0 1 0 0-.01M17 20a3 3 0 1 0 0-.01M6 17h8M5 17v-6h8l1 3M7 11V7h4v4" />,
  borepile: <path d="M12 2v14M9 6h6M9 10h6M9 14h6M12 16l-3 6m3-6 3 6M5 22h14" />,
  skylift: <path d="M3 19h10M5 19v-3h6v3M8 16l7-9M13 6h6v4h-6z" />,
  wheelloader: <path d="M5 19a3 3 0 1 0 0-.01M15 19a3 3 0 1 0 0-.01M8 18h4M3 17v-5h8v5M7 12V8h4l2 4M13 14l5-4 2 5-5 2" />,
  grader: <path d="M4 19a2 2 0 1 0 0-.01M10 19a2 2 0 1 0 0-.01M20 19a2 2 0 1 0 0-.01M2 17V11h6v6M8 14h10l2 3M10 11l3 3" />,
  dumptruck: <path d="M3 17V6l11 1-1 10M14 9h4l3 4v4h-7M7 20a2 2 0 1 0 0-.01M17 20a2 2 0 1 0 0-.01" />,
};

export function Icon({ name, size = 24, className = "", filled = false }: { name: string; size?: number; className?: string; filled?: boolean }) {
  const body = P[name] ?? P.gear;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {body}
    </svg>
  );
}
