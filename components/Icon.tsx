import type { ReactNode } from "react";

const PATHS = {
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></>,
  mail: <><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></>,
  cal: <><rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/></>,
  home: <><path d="m3 11 9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></>,
  refi: <><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12A9 9 0 0 1 18.5 5.8L21 8"/><path d="M21 3v5h-5"/></>,
  bank: <><path d="m3 9 9-6 9 6z"/><path d="M5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/></>,
  medal: <><circle cx="12" cy="15" r="6"/><path d="M8.5 10 5 3h4.5L12 8l2.5-5H19l-3.5 7"/><path d="m12 12.5.9 1.700 1.900.3-1.400 1.300.3 1.900-1.700-.9-1.700.9.3-1.900-1.400-1.300 1.900-.3z"/></>,
  estate: <><path d="M2 21h20"/><path d="M4 21V11l5-4 5 4v10"/><path d="M14 21V5l6 3v13"/><path d="M8 21v-5h2v5M17 11v.01M17 15v.01"/></>,
  cash: <><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5.5 12h.01M18.5 12h.01"/></>,
  reverse: <><path d="m3 11 9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M12 17.5s-3.5-2.100-3.5-4.300a1.800 1.800 0 0 1 3.5-.7 1.800 1.800 0 0 1 3.5.7c0 2.200-3.5 4.300-3.5 4.300z"/></>,
  chart: <><path d="M3 21h18"/><path d="M5 21v-6h3v6M10.5 21V11h3v10M16 21V7h3v14"/><path d="m4 9 6-5 3 2 6-4"/></>,
  line: <><path d="M3 12a9 9 0 1 1 18 0"/><path d="m12 12 4-4"/><circle cx="12" cy="12" r="1.200"/><path d="M3 17h18M6 21h12"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
  person: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/></>,
  percent: <><path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/></>,
  doc: <><path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-11z"/><path d="M14 2.5v6h6M8 13h8M8 17h5"/></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></>,
  wrench: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5 2.5-2.5z"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  close: <><path d="M18 6 6 18M6 6l12 12"/></>,
  left: <><path d="m15 18-6-6 6-6"/></>,
  right: <><path d="m9 18 6-6-6-6"/></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export default function Icon({ name, big = false }: { name: IconName; big?: boolean }) {
  return (
    <svg className={big ? "ic big" : "ic"} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}
