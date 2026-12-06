/**
 * One icon family for the whole site: 24px grid, 1.5px stroke, round caps and joins, no fills.
 * Colour comes from currentColor, so every icon follows its container.
 */
const paths: Record<string, React.ReactNode> = {
  building: (<><path d="M4 21V5.5L12 3l8 2.5V21" /><path d="M9 21v-4h6v4" /><path d="M8 8h1M12 8h1M16 8h-1M8 12h1M12 12h1M16 12h-1" /><path d="M2.5 21h19" /></>),
  growth: (<><path d="M3 20h18" /><path d="M5 16l5-5 3.5 3.5L20 8" /><path d="M15.5 8H20v4.5" /></>),
  rocket: (<><path d="M14.5 4.5c2.4-1.2 4.6-1.4 5.5-1.5-.1.9-.3 3.1-1.5 5.5L13 14l-3-3 4.5-6.5Z" /><path d="M10 11l-3.5.5L4 14l4 .5M13 14l-.5 3.5L10 20l-.5-4" /><path d="M5.5 18.5c-.9.9-1 2.5-1 2.5s1.6-.1 2.5-1" /><circle cx="15.5" cy="8.5" r="1.2" /></>),
  person: (<><circle cx="12" cy="8" r="3.5" /><path d="M5 20.5c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></>),
  columns: (<><path d="M3 9.5 12 4l9 5.5" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" /><path d="M3 20.5h18" /></>),
  network: (<><circle cx="6" cy="6" r="2.2" /><circle cx="18" cy="6" r="2.2" /><circle cx="12" cy="18" r="2.2" /><path d="M8 7l2.8 9M16 7l-2.8 9M8.2 6h7.6" /></>),
  insight: (<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" /></>),
  megaphone: (<><path d="M4 10v4a1 1 0 0 0 1 1h2l7 4V5L7 9H5a1 1 0 0 0-1 1Z" /><path d="M17.5 9a4 4 0 0 1 0 6" /><path d="M7 15l1 5h2" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M8 14h2M14 14h2M8 17h2" /></>),
  book: (<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" /><path d="M8.5 7.5h7" /></>),
  compass: (<><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 1 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 1 0 5.7 5.7l1-1" /></>),
  briefcase: (<><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" /><path d="M3 12.5h18" /></>),
  article: (<><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4" /><path d="M9 11h7M9 14.5h7M9 18h4" /></>),
  report: (<><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 17v-3M12 17v-6M16 17V8" /></>),
  guide: (<><path d="M12 6.5C10.5 5 8 4.5 3.5 4.5v14c4.5 0 7 .5 8.5 2 1.5-1.5 4-2 8.5-2v-14c-4.5 0-7 .5-8.5 2Z" /><path d="M12 6.5v14" /></>),
  play: (<><circle cx="12" cy="12" r="9" /><path d="M10 8.8v6.4l5.2-3.2L10 8.8Z" /></>),
  arrow: (<><path d="M4 12h15M14 7l5 5-5 5" /></>),
  pin: (<><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" /><circle cx="12" cy="10" r="2.6" /></>),
  phone: (<><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></>),
  plus: (<><path d="M12 5v14M5 12h14" /></>),
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
