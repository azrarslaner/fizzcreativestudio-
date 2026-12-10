/** Simple line icons for the services and process pages (plain SVG, not brand marks). */
const P = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export type IconName = "branding" | "social" | "web" | "growth" | "listen" | "plan" | "make" | "grow" | "mail" | "insta" | "pin" | "phone" | "star";

export default function Icon({ name, size = 64 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 64 64", "aria-hidden": true as const, focusable: false as const };
  switch (name) {
    case "branding": // pen nib on a baseline
      return (<svg {...common}><path {...P} d="M32 8 46 28 32 44 18 28Z" /><path {...P} d="M32 28v16M18 54h28" /><circle cx="32" cy="28" r="3" fill="currentColor" /></svg>);
    case "social": // megaphone
      return (<svg {...common}><path {...P} d="M10 26v12h10l20 12V14L20 26Z" /><path {...P} d="M48 24c4 3 4 13 0 16M20 38l3 14h7l-3-14" /></svg>);
    case "web": // laptop with code
      return (<svg {...common}><rect {...P} x="12" y="14" width="40" height="28" rx="3" /><path {...P} d="M6 50h52M26 24l-6 7 6 7M38 24l6 7-6 7" /></svg>);
    case "growth": // bars + arrow
      return (<svg {...common}><path {...P} d="M12 52V38M26 52V28M40 52V34M54 52V16" /><path {...P} d="M10 24 24 14l10 6 20-12M44 8h10v10" /></svg>);
    case "listen": // magnifier
      return (<svg {...common}><circle {...P} cx="28" cy="28" r="14" /><path {...P} d="m38 38 14 14M22 24a8 8 0 0 1 8-4" /></svg>);
    case "plan": // target
      return (<svg {...common}><circle {...P} cx="30" cy="34" r="20" /><circle {...P} cx="30" cy="34" r="11" /><circle cx="30" cy="34" r="3.5" fill="currentColor" /><path {...P} d="M32 32 52 12M46 12h6v6" /></svg>);
    case "make": // layers
      return (<svg {...common}><path {...P} d="m32 10 24 12-24 12L8 22Z" /><path {...P} d="m8 32 24 12 24-12M8 42l24 12 24-12" /></svg>);
    case "grow": // sprout / rising chart
      return (<svg {...common}><path {...P} d="M10 54h44M16 46l12-12 8 8 18-22M44 20h10v10" /></svg>);
    case "mail":
      return (<svg {...common} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>);
    case "insta":
      return (<svg {...common} viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" /></svg>);
    case "phone":
      return (<svg {...common} viewBox="0 0 24 24"><path d="M6.6 3.5h3l1.4 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.4v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>);
    case "star":
      return (<svg {...common} viewBox="0 0 24 24"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>);
    case "pin":
      return (<svg {...common} viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="9.5" r="2.6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>);
  }
}
