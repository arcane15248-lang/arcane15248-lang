import { useEffect, useMemo, useRef, useState } from "react";
import { ResearchPanel } from "./ResearchPanel";
import {
  CATEGORIES,
  CERTAINTY,
  ERAS,
  EVENTS,
  MAX_YEAR,
  MIN_YEAR,
  PEOPLE,
  fmtYear,
  type Category,
  type Person,
} from "./data";

const ROW_H = 30;
const ROW_GAP = 6;
const HEADER_H = 78;
const PAD = 30;

const certIcon = { exacta: "●", biblica: "◐", estimada: "○" } as const;

export default function App() {
  const [ppy, setPpy] = useState(0.55); // pixeles por año
  const [cursor, setCursor] = useState(-2000);
  const [active, setActive] = useState<Record<Category, boolean>>(
    Object.fromEntries(Object.keys(CATEGORIES).map((k) => [k, true])) as Record<Category, boolean>
  );
  const [selected, setSelected] = useState<Person | null>(PEOPLE.find((p) => p.name === "Matusalén") ?? null);
  const [playing, setPlaying] = useState(false);
  const [showResearch, setShowResearch] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const followCursor = useRef(true);

  const people = useMemo(
    () => PEOPLE.filter((p) => active[p.cat]).sort((a, b) => a.birth - b.birth),
    [active]
  );

  const x = (y: number) => (y - MIN_YEAR) * ppy + PAD;
  const width = (MAX_YEAR - MIN_YEAR) * ppy + PAD * 2;
  const height = HEADER_H + people.length * (ROW_H + ROW_GAP) + 20;

  const alive = people.filter((p) => cursor >= p.birth && cursor <= p.death);

  // Mantener visible la línea vertical
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !followCursor.current) return;
    const cx = x(cursor);
    const margin = 80;
    if (cx < el.scrollLeft + margin || cx > el.scrollLeft + el.clientWidth - margin) {
      el.scrollLeft = cx - el.clientWidth / 2;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cursor, ppy]);

  // Reproducción animada
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setCursor((c) => {
        const n = c + 4;
        if (n >= MAX_YEAR) {
          setPlaying(false);
          return MAX_YEAR;
        }
        return n;
      });
    }, 30);
    return () => clearInterval(id);
  }, [playing]);

  const yearFromEvent = (clientX: number) => {
    const r = innerRef.current!.getBoundingClientRect();
    const y = (clientX - r.left - PAD) / ppy + MIN_YEAR;
    return Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(y)));
  };

  const tickStep = [10, 25, 50, 100, 250, 500, 1000].find((s) => s * ppy >= 70) ?? 1000;
  const ticks: number[] = [];
  for (let t = Math.ceil(MIN_YEAR / tickStep) * tickStep; t <= MAX_YEAR; t += tickStep) ticks.push(t);

  const zoomTo = (v: number) => {
    followCursor.current = true;
    setPpy(v);
  };

  const fitAll = () => {
    const el = scrollRef.current;
    if (!el) return;
    zoomTo(Math.max(0.15, (el.clientWidth - PAD * 2) / (MAX_YEAR - MIN_YEAR)));
  };

  const longest = [...PEOPLE].sort((a, b) => b.age - a.age)[0];

  return (
    <div className="min-h-screen bg-[#f6f3ec] text-stone-800" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Encabezado */}
      <header className="relative overflow-hidden border-b border-stone-300/60 bg-gradient-to-br from-[#2b1d12] via-[#3d2a1a] to-[#1c130c] text-amber-50">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #fbbf24 0, transparent 40%), radial-gradient(circle at 80% 80%, #e11d48 0, transparent 35%)" }} />
        <div className="relative mx-auto max-w-[1500px] px-6 py-8">
          <p className="text-xs uppercase tracking-[0.3em] text-amber-300/80">Investigación cronológica · Texto Masorético</p>
          <h1 className="mt-2 text-3xl font-bold md:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            ¿Cuánto vivieron realmente los personajes bíblicos?
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-amber-100/80 md:text-base">
            {PEOPLE.length} personajes desde Adán hasta el apóstol Juan, situados en una línea de tiempo de más de 4.000 años.
            Arrastra la línea vertical (o usa la barra deslizante) para descubrir quiénes estaban vivos al mismo tiempo.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat k="Más longevo" v={`${longest.name} · ${longest.age} años`} />
            <Stat k="Creación (cronología usada)" v="≈ 4174 a.C." />
            <Stat k="Diluvio" v="≈ 2518 a.C. (AM 1656)" />
            <Stat k="Último >120 años" v="Joiada · 130 años" />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowResearch(true)}
              className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-[#2b1d12] shadow-lg transition hover:bg-amber-400"
            >
              📖 Leer la investigación profunda
            </button>
            <span className="text-xs text-amber-100/70">Tradiciones textuales · cronologías comparadas · casos singulares · fuentes</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 py-6 md:px-6">
        {/* Controles */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {(Object.keys(CATEGORIES) as Category[]).map((c) => (
            <button
              key={c}
              onClick={() => setActive((a) => ({ ...a, [c]: !a[c] }))}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                active[c] ? "border-transparent text-white shadow-sm" : "border-stone-300 bg-white text-stone-400"
              }`}
              style={active[c] ? { background: CATEGORIES[c].color } : {}}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: active[c] ? "#fff" : CATEGORIES[c].color }} />
              {CATEGORIES[c].label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3 py-1 text-xs">
            <span className="text-stone-500">Zoom</span>
            <button className="h-6 w-6 rounded-full bg-stone-100 font-bold hover:bg-stone-200" onClick={() => zoomTo(Math.max(0.15, ppy / 1.4))}>−</button>
            <input type="range" min={0.15} max={6} step={0.05} value={ppy} onChange={(e) => zoomTo(+e.target.value)} className="w-24 accent-amber-700" />
            <button className="h-6 w-6 rounded-full bg-stone-100 font-bold hover:bg-stone-200" onClick={() => zoomTo(Math.min(6, ppy * 1.4))}>+</button>
            <button className="rounded-full bg-stone-800 px-2.5 py-1 text-white hover:bg-stone-700" onClick={fitAll}>Ver todo</button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          {/* Línea de tiempo */}
          <section className="overflow-hidden rounded-2xl border border-stone-300/70 bg-white shadow-sm">
            <div
              ref={scrollRef}
              className="relative h-[62vh] min-h-[420px] overflow-auto"
              onScroll={() => {
                if (!dragging.current) followCursor.current = false;
              }}
            >
              <div
                ref={innerRef}
                className="relative cursor-crosshair select-none"
                style={{ width, height }}
                onPointerDown={(e) => {
                  dragging.current = true;
                  followCursor.current = false;
                  (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
                  setCursor(yearFromEvent(e.clientX));
                }}
                onPointerMove={(e) => dragging.current && setCursor(yearFromEvent(e.clientX))}
                onPointerUp={() => (dragging.current = false)}
              >
                {/* Eras de fondo */}
                {ERAS.map((era) => (
                  <div key={era.label} className="absolute top-0 border-r border-stone-200/70" style={{ left: x(era.from), width: (era.to - era.from) * ppy, height, background: era.color }} />
                ))}
                {/* Líneas de ticks */}
                {ticks.map((t) => (
                  <div key={t} className="absolute top-0 w-px bg-stone-200" style={{ left: x(t), height }} />
                ))}
                {/* Eventos */}
                {EVENTS.map((ev) => (
                  <div key={ev.label} className="absolute top-0 border-l border-dashed border-stone-400/60" style={{ left: x(ev.year), height }} />
                ))}

                {/* Cabecera fija */}
                <div className="sticky top-0 z-20 border-b border-stone-200 bg-white/90 backdrop-blur" style={{ height: HEADER_H, width }}>
                  {ERAS.map((era) => (
                    <div key={era.label} className="absolute top-1 overflow-hidden truncate px-1 text-[10px] font-semibold uppercase tracking-wider text-stone-500" style={{ left: x(era.from), width: (era.to - era.from) * ppy }}>
                      {era.label}
                    </div>
                  ))}
                  {EVENTS.map((ev) => (
                    <div key={ev.label} className="group absolute top-5" style={{ left: x(ev.year) }}>
                      <div className="-ml-1.5 h-3 w-3 rotate-45 border-2 border-white bg-stone-600 shadow" />
                      <div className="pointer-events-none absolute left-2 top-[-2px] whitespace-nowrap rounded bg-stone-800 px-1.5 py-0.5 text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                        {ev.label} · {fmtYear(ev.year)}
                      </div>
                    </div>
                  ))}
                  {ticks.map((t) => (
                    <div key={t} className="absolute bottom-1 -translate-x-1/2 text-[10px] tabular-nums text-stone-500" style={{ left: x(t) }}>
                      {t === 0 ? "0" : fmtYear(t)}
                    </div>
                  ))}
                  {/* Etiqueta del año en la línea */}
                  <div className="absolute top-9 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-white shadow-lg" style={{ left: x(cursor) }}>
                    {fmtYear(cursor)}
                    <div className="absolute left-1/2 top-full -ml-1 h-0 w-0 border-x-4 border-t-4 border-x-transparent border-t-red-600" />
                  </div>
                </div>

                {/* Barras */}
                {people.map((p, i) => {
                  const isAlive = cursor >= p.birth && cursor <= p.death;
                  const w = Math.max(3, (p.death - p.birth) * ppy);
                  const label = `${p.name} · ${p.age} años`;
                  const fits = w > label.length * 6.4 + 16;
                  const col = CATEGORIES[p.cat].color;
                  const top = HEADER_H + 10 + i * (ROW_H + ROW_GAP);
                  return (
                    <div
                      key={p.name}
                      className="absolute flex items-center"
                      style={{ left: x(p.birth), top, height: ROW_H }}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        setSelected(p);
                      }}
                    >
                      <div
                        title={`${p.name}: ${fmtYear(p.birth)} – ${fmtYear(p.death)} (${p.age} años)`}
                        className="relative flex h-full cursor-pointer items-center overflow-hidden rounded-md px-2 text-[11px] font-semibold text-white transition-all"
                        style={{
                          width: w,
                          background: p.cert === "estimada" ? `repeating-linear-gradient(135deg, ${col}, ${col} 8px, ${col}cc 8px, ${col}cc 16px)` : col,
                          opacity: isAlive ? 1 : 0.35,
                          boxShadow: isAlive ? `0 0 0 2px #fff, 0 0 0 4px ${col}, 0 4px 14px ${col}66` : "none",
                          outline: selected?.name === p.name ? "2px solid #1c1917" : "none",
                          outlineOffset: 3,
                        }}
                      >
                        {fits && <span className="truncate whitespace-nowrap drop-shadow">{label}</span>}
                        {isAlive && (
                          <div className="absolute top-0 h-full w-0.5 bg-white/80" style={{ left: (cursor - p.birth) * ppy }} />
                        )}
                      </div>
                      {!fits && (
                        <span className="ml-1.5 whitespace-nowrap text-[11px] font-semibold" style={{ color: col, opacity: isAlive ? 1 : 0.55 }}>
                          {label}
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* Línea vertical */}
                <div className="pointer-events-none absolute top-0 z-10 w-0.5 bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.6)]" style={{ left: x(cursor) - 1, height }} />
              </div>
            </div>

            {/* Barra horizontal de control */}
            <div className="flex items-center gap-3 border-t border-stone-200 bg-stone-50 px-4 py-3">
              <button
                onClick={() => {
                  if (!playing && cursor >= MAX_YEAR) setCursor(MIN_YEAR);
                  followCursor.current = true;
                  setPlaying((p) => !p);
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-600 text-white shadow hover:bg-red-700"
                aria-label="Reproducir"
              >
                {playing ? "❚❚" : "▶"}
              </button>
              <input
                type="range"
                min={MIN_YEAR}
                max={MAX_YEAR}
                value={cursor}
                onChange={(e) => {
                  followCursor.current = true;
                  setCursor(+e.target.value);
                }}
                className="w-full accent-red-600"
              />
              <div className="w-28 shrink-0 rounded-md bg-white px-2 py-1 text-center text-sm font-bold tabular-nums text-red-600 ring-1 ring-stone-200">
                {fmtYear(cursor)}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-stone-200 px-4 py-2">
              <span className="mr-1 self-center text-[11px] text-stone-500">Saltar a:</span>
              {EVENTS.map((ev) => (
                <button
                  key={ev.label}
                  onClick={() => {
                    followCursor.current = true;
                    setCursor(ev.year);
                  }}
                  className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] text-stone-700 hover:bg-amber-100"
                >
                  {ev.label}
                </button>
              ))}
            </div>
          </section>

          {/* Panel lateral */}
          <aside className="flex flex-col gap-4">
            <div className="rounded-2xl border border-stone-300/70 bg-white p-4 shadow-sm">
              <div className="flex items-baseline justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500">Vivos en</h2>
                <span className="text-xl font-bold text-red-600 tabular-nums">{fmtYear(cursor)}</span>
              </div>
              <p className="mb-3 text-xs text-stone-500">{alive.length} personaje{alive.length !== 1 && "s"} con vida</p>
              <ul className="max-h-[300px] space-y-1.5 overflow-auto pr-1">
                {alive.length === 0 && <li className="rounded-lg bg-stone-50 p-3 text-center text-xs text-stone-400">Nadie de la lista vivía en este año</li>}
                {alive.map((p) => {
                  const ageNow = cursor - p.birth;
                  return (
                    <li key={p.name}>
                      <button onClick={() => setSelected(p)} className="w-full rounded-lg p-2 text-left transition hover:bg-stone-50" style={{ background: CATEGORIES[p.cat].soft }}>
                        <div className="flex items-center justify-between text-sm font-semibold">
                          <span style={{ color: CATEGORIES[p.cat].color }}>{p.name}</span>
                          <span className="text-xs text-stone-600 tabular-nums">{ageNow} / {p.age}</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white">
                          <div className="h-full rounded-full" style={{ width: `${(ageNow / p.age) * 100}%`, background: CATEGORIES[p.cat].color }} />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {selected && (
              <div className="rounded-2xl border border-stone-300/70 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: CATEGORIES[selected.cat].color }} />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{CATEGORIES[selected.cat].label}</span>
                </div>
                <h3 className="mt-1 text-2xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{selected.name}</h3>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-4xl font-black tabular-nums" style={{ color: CATEGORIES[selected.cat].color }}>{selected.age}</span>
                  <span className="pb-1 text-sm text-stone-500">años de vida</span>
                </div>
                <p className="mt-1 text-sm text-stone-600">{fmtYear(selected.birth)} — {fmtYear(selected.death)}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-700">{selected.note}</p>
                <div className="mt-3 space-y-1 text-xs text-stone-500">
                  <p><b>Referencia:</b> {selected.ref}</p>
                  <p><b>Fiabilidad:</b> {certIcon[selected.cert]} {CERTAINTY[selected.cert]}</p>
                </div>
                <button
                  onClick={() => {
                    followCursor.current = true;
                    setCursor(selected.birth);
                  }}
                  className="mt-3 w-full rounded-lg bg-stone-800 py-2 text-xs font-semibold text-white hover:bg-stone-700"
                >
                  Mover la línea a su nacimiento
                </button>
              </div>
            )}

            <div className="rounded-2xl border border-stone-300/70 bg-white p-4 text-xs text-stone-600 shadow-sm">
              <p className="mb-2 font-bold uppercase tracking-wider text-stone-500">Leyenda</p>
              <p className="flex items-center gap-2"><span className="inline-block h-3 w-8 rounded bg-stone-500" /> Edad bíblica (exacta o declarada)</p>
              <p className="mt-1 flex items-center gap-2"><span className="inline-block h-3 w-8 rounded" style={{ background: "repeating-linear-gradient(135deg,#78716c,#78716c 4px,#a8a29e 4px,#a8a29e 8px)" }} /> Edad estimada (no registrada)</p>
              <p className="mt-1 flex items-center gap-2"><span className="inline-block h-3 w-0.5 bg-red-600" /> Línea del año seleccionado</p>
            </div>
          </aside>
        </div>

        <Research />
      </main>
      <footer className="py-8 text-center text-xs text-stone-500">
        <button onClick={() => setShowResearch(true)} className="underline decoration-amber-600 decoration-2 underline-offset-4 hover:text-amber-800">
          Investigación profunda
        </button>
        {" · "}Cronología basada en el Texto Masorético y en la datación conservadora (Éxodo 1446 a.C.). Las fechas absolutas son aproximadas.
      </footer>

      {showResearch && <ResearchPanel onClose={() => setShowResearch(false)} />}
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl border border-amber-200/20 bg-white/5 px-4 py-3 backdrop-blur">
      <p className="text-[10px] uppercase tracking-widest text-amber-300/70">{k}</p>
      <p className="mt-1 text-sm font-semibold">{v}</p>
    </div>
  );
}

function Research() {
  const chain = [...PEOPLE].filter((p) => p.cert !== "estimada").sort((a, b) => a.birth - b.birth);
  const max = 969;
  return (
    <section className="mt-8 grid gap-4 lg:grid-cols-3">
      <div className="rounded-2xl border border-stone-300/70 bg-white p-5 shadow-sm lg:col-span-2">
        <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>El declive de la longevidad</h2>
        <p className="mt-1 text-sm text-stone-500">Edades registradas en el texto bíblico, en orden cronológico. Se observan tres escalones: antes del Diluvio (~900 años), tras el Diluvio y Babel (~450 → ~200) y la era patriarcal (~175 → 120).</p>
        <div className="mt-4 flex h-56 items-end gap-[3px]">
          {chain.map((p) => (
            <div key={p.name} className="group relative flex-1">
              <div className="w-full rounded-t transition-all group-hover:brightness-110" style={{ height: `${(p.age / max) * 200}px`, background: CATEGORIES[p.cat].color }} />
              <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded bg-stone-800 px-2 py-1 text-[10px] text-white opacity-0 group-hover:opacity-100">
                {p.name}: {p.age}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-[10px] text-stone-400"><span>Adán</span><span>Diluvio</span><span>Abraham</span><span>Moisés</span><span>Reyes</span></div>
      </div>

      <div className="rounded-2xl border border-stone-300/70 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Hallazgos clave</h2>
        <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
          <li>• <b>Adán</b> vivió hasta conocer a <b>Lamec</b>, padre de Noé (56 años de coincidencia).</li>
          <li>• <b>Matusalén</b> murió el mismo año del Diluvio (AM 1656).</li>
          <li>• <b>Sem</b>, hijo de Noé, fue contemporáneo de Abraham durante 150 años y murió cuando Isaac tenía 50.</li>
          <li>• <b>Heber</b> sobrevivió a todos sus descendientes hasta Abraham.</li>
          <li>• <b>Noé</b> murió solo 2 años antes del nacimiento de Abraham.</li>
          <li>• Gn 6:3 («serán sus días 120 años»): Moisés vive exactamente 120.</li>
          <li>• Sal 90:10, escrito por Moisés: «los días de nuestra edad son setenta años».</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-stone-300/70 bg-white p-5 text-sm text-stone-700 shadow-sm lg:col-span-3">
        <h2 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Metodología y advertencias</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <div>
            <h3 className="font-semibold text-stone-900">Fuente textual</h3>
            <p className="mt-1 text-stone-600">Se usan las cifras del <b>Texto Masorético</b> (base de la Reina-Valera). La <b>Septuaginta</b> añade ~100 años a la edad de paternidad de varios patriarcas, situando la Creación hacia el 5500 a.C.; el <b>Pentateuco Samaritano</b> también difiere. Las edades de muerte, sin embargo, coinciden en gran parte.</p>
          </div>
          <div>
            <h3 className="font-semibold text-stone-900">Fechas absolutas</h3>
            <p className="mt-1 text-stone-600">Ancla: 1 Reyes 6:1 (480 años del Éxodo al 4º año de Salomón, 966 a.C.) → Éxodo 1446 a.C.; Éx 12:40 (430 años en Egipto) → Jacob entra en Egipto en 1876 a.C. Desde ahí se reconstruye hacia atrás con Gn 5 y 11. Ussher, con otra lectura, obtuvo 4004 a.C.</p>
          </div>
          <div>
            <h3 className="font-semibold text-stone-900">Grado de certeza</h3>
            <p className="mt-1 text-stone-600">Las edades de Génesis 5–50 están explícitas. Para reyes se calcula «edad al subir al trono + años de reinado». Para profetas y apóstoles la Biblia no da la edad: son estimaciones tradicionales y se muestran con barras rayadas.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
