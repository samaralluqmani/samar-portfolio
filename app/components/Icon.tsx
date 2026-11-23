const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  external: "M6 18 18 6M8 6h10v10",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  play: "m8 5 12 7-12 7z",
  chart: "M4 4v16h16M9 16v-4m5 4V8m5 8V5",
  file: "M6 3h8l4 4v14H6z M14 3v5h4M9 12h6m-6 4h6",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6",
  spark: "M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z",
  chip: "M6 6h12v12H6z M9 9h6v6H9z M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3",
  github: "M9 19c-4 1-4-2-6-2m12 5v-3a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 7c.1-.3.6-1.6-.1-3.5 0 0-1.1-.3-3.6 1.3a12.3 12.3 0 0 0-6.4 0C5.8 3.2 4.7 3.5 4.7 3.5 4 5.4 4.5 6.7 4.6 7a4.7 4.7 0 0 0-1.3 3.7c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 8 19v3",
  linkedin: "M4 9v11m0-16v.1M10 20V9m0 4c0-5 10-6 10 1v6",
};

export default function Icon({ name, size = 16 }: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.75"
      strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={paths[name]} />
    </svg>
  );
}
