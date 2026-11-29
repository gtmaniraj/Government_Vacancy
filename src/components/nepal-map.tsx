import { MAP_VIEWBOX, PROVINCE_PATHS } from "@/data/province-paths";

export const PROVINCES = [
  {
    id: "Koshi",
    name: "Koshi",
    short: "Koshi",
    nameNp: "कोशी",
    hq: "Biratnagar",
    href: "https://psc.koshi.gov.np/",
  },
  {
    id: "Madhesh",
    name: "Madhesh",
    short: "Madhesh",
    nameNp: "मधेश",
    hq: "Janakpur",
    href: "https://ppsc.madhesh.gov.np/",
  },
  {
    id: "Bagmati",
    name: "Bagmati",
    short: "Bagmati",
    nameNp: "बागमती",
    hq: "Hetauda",
    href: "https://ppsc.bagamati.gov.np/",
  },
  {
    id: "Gandaki",
    name: "Gandaki",
    short: "Gandaki",
    nameNp: "गण्डकी",
    hq: "Pokhara",
    href: "https://ppsc.gandaki.gov.np/",
  },
  {
    id: "Lumbini",
    name: "Lumbini",
    short: "Lumbini",
    nameNp: "लुम्बिनी",
    hq: "Deukhuri",
    href: "https://ppsc.lumbini.gov.np/",
  },
  {
    id: "Karnali",
    name: "Karnali",
    short: "Karnali",
    nameNp: "कर्णाली",
    hq: "Birendranagar",
    href: "https://ppsc.karnali.gov.np/",
  },
  {
    id: "Sudurpashchim",
    name: "Sudurpashchim",
    short: "Sudur",
    nameNp: "सुदूरपश्चिम",
    hq: "Godawari",
    href: "https://psc.sudurpashchim.gov.np/",
  },
] as const;

export type ProvinceId = (typeof PROVINCES)[number]["id"];

/** City positions fitted to the same equirectangular map as the province outlines. */
const CAPITALS: Record<ProvinceId, { x: number; y: number }> = {
  Koshi: { x: 875, y: 548 },
  Madhesh: { x: 714, y: 512 },
  Bagmati: { x: 608, y: 430 },
  Gandaki: { x: 483, y: 322 },
  Lumbini: { x: 303, y: 368 },
  Karnali: { x: 202, y: 268 },
  Sudurpashchim: { x: 78, y: 228 },
};

const KATHMANDU = { x: 643, y: 386 };

const NAME_AT: Record<ProvinceId, { x: number; y: number }> = {
  Koshi: { x: 860, y: 430 },
  Madhesh: { x: 630, y: 468 },
  Bagmati: { x: 730, y: 348 },
  Gandaki: { x: 530, y: 230 },
  Lumbini: { x: 390, y: 300 },
  Karnali: { x: 300, y: 150 },
  Sudurpashchim: { x: 118, y: 130 },
};

export function NepalMap({
  selected,
  counts,
  aside,
  onSelect,
}: {
  selected: ProvinceId | "all";
  counts: Map<string, number>;
  aside?: Map<string, string>;
  onSelect: (id: ProvinceId | "all") => void;
}) {
  const active = PROVINCES.find((item) => item.id === selected);
  return (
    <section className="mt-8" aria-labelledby="province-map-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="province-map-heading" className="font-display text-2xl">
            Seven provinces
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
            Tap a province for its posts. Each dot is that province’s capital. The Nepal flag at Kathmandu
            shows vacancies from all seven provinces.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelect("all")}
          className={
            selected === "all"
              ? "min-h-11 rounded-full bg-ink px-4 text-sm font-medium text-card"
              : "min-h-11 rounded-full border border-line bg-card px-4 text-sm font-medium"
          }
        >
          All Nepal
        </button>
      </div>

      <div className="mt-4 rounded-3xl border border-line bg-card p-3 shadow-(--shadow-rest) sm:p-5">
        <svg viewBox={MAP_VIEWBOX} role="img" aria-label="Map of Nepal’s seven provinces" className="h-auto w-full">
          {PROVINCES.map((province) => {
            const on = selected === province.id;
            const count = counts.get(province.id) ?? 0;
            const extra = aside?.get(province.id);
            return (
              <path
                key={province.id}
                d={PROVINCE_PATHS[province.id]}
                tabIndex={0}
                role="button"
                aria-pressed={on}
                aria-label={`${province.name}, ${count} shown${extra ? `, ${extra}` : ""}`}
                onClick={() => onSelect(on ? "all" : province.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onSelect(on ? "all" : province.id);
                  }
                }}
                strokeLinejoin="round"
                className={
                  on
                    ? "cursor-pointer fill-crimson stroke-card outline-none"
                    : "cursor-pointer fill-land stroke-card outline-none hover:fill-blush"
                }
                strokeWidth={on ? 2.4 : 1.4}
              />
            );
          })}
          {PROVINCES.map((province) => {
            const label = NAME_AT[province.id];
            const on = selected === province.id;
            return (
              <text
                key={`${province.id}-label`}
                x={label.x}
                y={label.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className={on ? "pointer-events-none fill-card text-xs font-semibold" : "pointer-events-none fill-ink text-xs font-medium"}
              >
                {province.short}
              </text>
            );
          })}
          {PROVINCES.map((province) => {
            const spot = CAPITALS[province.id];
            const on = selected === province.id;
            return (
              <g key={`${province.id}-capital`} className="pointer-events-none">
                <circle
                  cx={spot.x}
                  cy={spot.y}
                  r={on ? 5 : 3.6}
                  className={on ? "fill-card stroke-crimson" : "fill-crimson stroke-card"}
                  strokeWidth={1.4}
                />
                <text
                  x={spot.x < 220 ? spot.x + 8 : spot.x}
                  y={spot.y - 8}
                  textAnchor={spot.x < 220 ? "start" : "middle"}
                  className={on ? "fill-card text-[10px] font-semibold" : "fill-crimson-deep text-[10px] font-semibold"}
                >
                  {province.hq}
                </text>
              </g>
            );
          })}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={selected === "all"}
            aria-label="Kathmandu. Show vacancies from all provinces"
            transform={`translate(${KATHMANDU.x}, ${KATHMANDU.y})`}
            onClick={() => onSelect("all")}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect("all");
              }
            }}
            className="cursor-pointer outline-none"
          >
            <title>Kathmandu · all provinces</title>
            {selected === "all" ? <circle r="16" className="fill-card stroke-crimson" strokeWidth="1.6" /> : null}
            <line x1="0" y1="-20" x2="0" y2="4" stroke="#1a1612" strokeWidth="1.3" />
            <path d="M0 -19 L11 -13.2 L0 -13.2 L14.5 -4.2 L0 -4.2 Z" fill="#8f1d2c" stroke="#003893" strokeWidth="0.7" />
            <circle cx="4.2" cy="-15.4" r="1.05" fill="#fff" />
            <circle cx="5.4" cy="-8.4" r="1.25" fill="#fff" />
            <text x="18" y="2" className="fill-ink text-[11px] font-semibold">
              Kathmandu
            </text>
          </g>
        </svg>
      </div>

      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-4">
        {PROVINCES.map((province) => (
          <li key={province.id}>
            <button
              type="button"
              onClick={() => onSelect(selected === province.id ? "all" : province.id)}
              className={selected === province.id ? "font-medium text-crimson" : "text-ink"}
            >
              {province.name}
              <span className="text-muted"> · {province.hq}</span>
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => onSelect("all")}
            className={selected === "all" ? "font-medium text-crimson" : "text-ink"}
          >
            Kathmandu
            <span className="text-muted"> · all provinces</span>
          </button>
        </li>
      </ul>

      <div className="chip-row -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Province">
        {PROVINCES.map((province) => {
          const on = selected === province.id;
          const count = counts.get(province.id) ?? 0;
          const extra = aside?.get(province.id);
          return (
            <button
              key={province.id}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(on ? "all" : province.id)}
              className={
                on
                  ? "num min-h-11 shrink-0 rounded-full bg-crimson px-4 text-sm font-medium text-card"
                  : "num min-h-11 shrink-0 rounded-full border border-line bg-card px-4 text-sm font-medium"
              }
            >
              {province.name} {count}
              {extra ? <span className={on ? "text-card/80" : "text-muted"}> · {extra}</span> : null}
            </button>
          );
        })}
      </div>
      {active ? (
        <p className="mt-2 text-sm text-muted">
          {active.nameNp} · capital {active.hq}. Kathmandu is the federal capital, not this province’s.{" "}
          <a className="font-medium text-crimson" href={active.href} target="_blank" rel="noreferrer">
            Official commission site
          </a>
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted">
          Kathmandu · federal capital. Showing posts from all seven provinces.
        </p>
      )}
    </section>
  );
}
