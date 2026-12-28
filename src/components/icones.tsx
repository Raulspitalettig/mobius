const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.3, "aria-hidden": true } as const;
type P = { className?: string };

export const IconeInstagram = ({ className = "size-5.5" }: P) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.6" />
    <circle cx="12" cy="12" r="3.9" />
    <circle cx="16.9" cy="7.1" r=".6" fill="currentColor" />
  </svg>
);
export const IconeWhatsapp = ({ className = "size-5.5" }: P) => (
  <svg {...base} className={className}>
    <path d="M3.7 20.3 5 16.2a8.4 8.4 0 1 1 3 2.9z" />
    <path d="M9 8.2c-.9.9-.6 2.6 1.2 4.6 1.9 2 3.8 2.6 4.8 1.7l.6-.7-1.9-1.4-1 .7c-.9-.4-1.6-1.1-2.1-2.1l.7-.9-1.2-2z" strokeLinejoin="round" />
  </svg>
);
export const IconeInicio = ({ className = "size-5.5" }: P) => (
  <svg {...base} className={className}>
    <path d="m4 11 8-6.5L20 11v8.5h-5.5v-5h-5v5H4z" strokeLinejoin="round" />
  </svg>
);
export const IconeRelogio = ({ className = "size-5.5" }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="5.6" />
    <path d="M9 7 9.6 3h4.8L15 7M9 17l.6 4h4.8l.6-4M12 9v3l1.8 1.4M17.6 11v2" strokeLinejoin="round" />
  </svg>
);
