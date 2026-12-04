const icons = {
  home: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
  grid: 'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  moon: 'M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z',
  drop: 'M12 3C9 7 5 12 5 15a7 7 0 0 0 14 0c0-3-4-8-7-12Z',
  heart: 'M12 21 3.7 12.7a5.5 5.5 0 0 1 7.8-7.8l.5.5.5-.5a5.5 5.5 0 0 1 7.8 7.8Z',
  close: 'M5 5l14 14M19 5 5 19',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  tag: 'M3 12 12 3h7l2 2v7l-9 9-9-9ZM16 7h.01',
  truck: 'M3 5h12v12H3zM15 9h3l3 4v4h-6M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm11 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  pin: 'M19 9c0 5-7 11-7 11S5 14 5 9a7 7 0 1 1 14 0Zm-7 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  card: 'M3 5h18v14H3V5Zm0 5h18M6 15h4',
  cash: 'M2 6h20v12H2V6Zm10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM5 12h1m12 0h1',
  pix: 'm12 2 5 5-5 5-5-5 5-5ZM2 12l5-5m-5 5 5 5 5-5 5 5 5-5-5-5m-10 10 5 5 5-5',
  bag: 'M5 8h14l1 13H4L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
  cart: 'M2 3h3l3 12h11l3-8H6m4 13h.01m8 0h.01',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0H4Z',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
  perfume: 'M10 2h4v4h-4V2Zm-2 5h8l4 9v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3l4-9Z',
  leaf: 'M3 20C1 11 8 5 21 3c0 12-6 19-15 16m-3 3c3-6 7-10 13-13',
  care: 'M12 21C2 17 2 9 2 5c5 0 9 2 10 6 1-4 5-6 10-6 0 4 0 12-10 16Zm0 0v-8',
  wellness: 'M10 3h4m-2 0v18M3 12h18m-18-2v4m18-4v4',
  coffee: 'M3 8h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm14 2h2a2 2 0 0 1 0 4h-2M2 21h18M7 5V2m5 3V2',
  shield: 'M12 22c-6-3-9-6-9-12V5l9-3 9 3v5c0 6-3 9-9 12ZM8 11l3 3 5-5',
  support: 'M3 13v-2a9 9 0 1 1 18 0v2m-18 0h2a2 2 0 0 1 2 2v3H5a2 2 0 0 1-2-2v-3Zm18 0h-2a2 2 0 0 0-2 2v3h2a2 2 0 0 0 2-2v-3Zm-2 5c-1 2-3 3-6 3',
  message: 'M21 11a9 9 0 0 1-9 9 9 9 0 0 1-4-1l-5 2 1-5a9 9 0 1 1 17-5ZM8 11h8',
};

export function StorefrontIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

export function StorefrontMark() {
  return (
    <svg viewBox="0 0 54 36" fill="none" aria-hidden="true">
      <path d="M27 1c-12 10-12 17 0 25C39 18 39 11 27 1Z" fill="currentColor" />
      <path d="M2 18c4 13 13 17 23 13-3-10-13-14-23-13Z" fill="currentColor" opacity=".72" />
      <path d="M52 17c-12 0-21 5-24 14 12 3 21-2 24-14Z" stroke="currentColor" strokeWidth="2" />
      <path d="M27 5v16M8 21l14 8m9 0 15-9" stroke="var(--mark-vein, #17372a)" strokeWidth="1.2" />
    </svg>
  );
}
