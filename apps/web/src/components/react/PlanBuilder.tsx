import { useState } from "react";
import type { PlanResponse, PlanSlotView } from "@/lib/content/plan-api";
import type { SlotKind } from "@/lib/planner";

export interface PlanRecipeOption {
  slug: string;
  title: string;
  describe: string;
}

interface Props {
  today: string;
  defaults: { batch: number; fresh: number; newCount: number };
  recipes: PlanRecipeOption[];
}

const SECTIONS: { kind: SlotKind; title: string }[] = [
  { kind: "batch", title: "Batch-Abend (vorkochen & einfrieren)" },
  { kind: "fresh", title: "Frische Abende" },
  { kind: "new", title: "Neu ausprobieren (frisch)" },
];

const input =
  "w-full rounded-md border border-stone-300 px-3 py-2 text-sm shadow-sm focus:border-stone-500 focus:outline-none";
const label = "mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500";
const btn = "rounded-md px-3 py-1.5 text-xs font-medium ring-1 ring-stone-300 hover:bg-stone-100 disabled:opacity-50";
const primary =
  "rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50";

function fold(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export default function PlanBuilder({ today, defaults, recipes }: Props) {
  const [date, setDate] = useState(today);
  const [batch, setBatch] = useState(String(defaults.batch));
  const [fresh, setFresh] = useState(String(defaults.fresh));
  const [newCount, setNewCount] = useState(String(defaults.newCount));
  const [kids, setKids] = useState(false);

  const [slots, setSlots] = useState<PlanSlotView[] | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const [replacing, setReplacing] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const opts = { date, batch, fresh, newCount, excludeNotKidFriendly: kids };
  const raw = () => (slots ?? []).map((s) => ({ kind: s.kind, slug: s.slug }));

  async function call(body: Record<string, unknown>): Promise<PlanResponse | null> {
    setBusy(true);
    setError(null);
    setInfo(null);
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, opts }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? res.statusText);
      return json as PlanResponse;
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function propose() {
    const r = await call({ action: "propose" });
    if (!r?.slots) return;
    setSlots(r.slots);
    setSaved(null);
    setReplacing(null);
    const bits = [];
    if (r.pools) bits.push(`Mögliche Rezepte: Batch ${r.pools.batch} · frisch ${r.pools.fresh} · neu ${r.pools.new}`);
    for (const m of r.missing ?? []) bits.push(`⚠ ${m.count}× ${m.kind}: keine passenden Rezepte mehr`);
    setInfo(bits.join(" — "));
  }

  async function reroll(index: number) {
    const r = await call({ action: "reroll", slots: raw(), index });
    if (r?.slots) setSlots(r.slots);
    if (r?.message) setInfo(r.message);
  }

  async function replace(index: number, slug: string) {
    const r = await call({ action: "replace", slots: raw(), index, slug });
    if (r?.slots) {
      setSlots(r.slots);
      setReplacing(null);
      setQuery("");
    }
  }

  async function accept() {
    if (!slots?.length) return;
    const r = await call({ action: "accept", slots: raw() });
    if (r?.file) setSaved(r.file);
  }

  const inPlan = new Set((slots ?? []).map((s) => s.slug));
  const q = fold(query.trim());
  const hits = q ? recipes.filter((r) => !inPlan.has(r.slug) && fold(r.title).includes(q)).slice(0, 8) : [];

  if (saved) {
    return (
      <div className="space-y-4 rounded-lg border border-emerald-300 bg-emerald-50 p-5 text-sm">
        <p className="font-semibold text-emerald-900">
          ✓ Plan übernommen: {slots?.length} Rezepte, gespeichert in <code>{saved}</code>.
        </p>
        <p className="text-emerald-900">
          Zum Veröffentlichen committen und pushen:
          <br />
          <code className="mt-1 inline-block rounded bg-white px-2 py-1">
            git add plans apps/web/src/content/recipes && git commit -m "Plan {date}" && git push
          </code>
        </p>
        <div className="flex gap-3">
          <a href="/plan" className={primary}>Plan ansehen</a>
          <button type="button" className={btn} onClick={() => { setSaved(null); setSlots(null); setInfo(null); }}>
            Neuen Plan erstellen
          </button>
        </div>
      </div>
    );
  }

  let n = 0;
  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-lg border border-stone-200 p-5 sm:grid-cols-5">
        <div className="sm:col-span-2">
          <span className={label}>Plandatum</span>
          <input className={input} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <span className={label}>Batch</span>
          <input className={input} type="number" min={0} max={20} value={batch} onChange={(e) => setBatch(e.target.value)} />
        </div>
        <div>
          <span className={label}>Frisch</span>
          <input className={input} type="number" min={0} max={20} value={fresh} onChange={(e) => setFresh(e.target.value)} />
        </div>
        <div>
          <span className={label}>davon neu</span>
          <input className={input} type="number" min={0} max={20} value={newCount} onChange={(e) => setNewCount(e.target.value)} />
        </div>
        <label className="flex items-center gap-2 text-sm sm:col-span-3">
          <input type="checkbox" checked={kids} onChange={(e) => setKids(e.target.checked)} />
          Nicht kindertaugliche Rezepte ausschliessen
        </label>
        <div className="sm:col-span-2 sm:text-right">
          <button type="button" className={primary} onClick={propose} disabled={busy}>
            {slots ? "Alles neu würfeln" : "Vorschlag erstellen"}
          </button>
        </div>
      </div>

      {info && <p className="text-sm text-stone-500">{info}</p>}
      {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>}

      {slots && (
        <>
          {SECTIONS.map((section) => {
            const list = slots.map((s, i) => ({ s, i })).filter(({ s }) => s.kind === section.kind);
            if (!list.length) return null;
            return (
              <section key={section.kind} className="space-y-3">
                <h2 className="text-lg font-semibold">{section.title}</h2>
                {list.map(({ s, i }) => (
                  <article key={`${i}-${s.slug}`} className="flex gap-4 rounded-lg border border-stone-200 p-3">
                    {s.image ? (
                      <img src={s.image} alt="" className="h-20 w-28 shrink-0 rounded object-cover" />
                    ) : (
                      <div className="h-20 w-28 shrink-0 rounded bg-stone-100" />
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <a href={`/recipes/${s.slug}/`} target="_blank" className="font-medium hover:underline">
                          {++n}. {s.title}
                        </a>
                        <div className="flex gap-1.5">
                          <button type="button" className={btn} disabled={busy} onClick={() => reroll(i)}>
                            Neu würfeln
                          </button>
                          <button
                            type="button"
                            className={btn}
                            disabled={busy}
                            onClick={() => { setReplacing(replacing === i ? null : i); setQuery(""); }}
                          >
                            Selbst wählen
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-stone-500">{s.describe}</p>
                      {s.notes.length > 0 && (
                        <ul className="space-y-0.5 text-xs text-stone-600">
                          {s.notes.map((note) => (
                            <li key={note} className="border-l-2 border-teal-300 pl-2">{note}</li>
                          ))}
                        </ul>
                      )}
                      {replacing === i && (
                        <div className="space-y-1 pt-2">
                          <input
                            autoFocus
                            className={input}
                            placeholder="Rezept suchen …"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                          />
                          {hits.map((h) => (
                            <button
                              key={h.slug}
                              type="button"
                              disabled={busy}
                              onClick={() => replace(i, h.slug)}
                              className="block w-full rounded px-2 py-1 text-left text-sm hover:bg-stone-100"
                            >
                              {h.title} <span className="text-xs text-stone-400">{h.describe}</span>
                            </button>
                          ))}
                          {q && !hits.length && <p className="text-xs text-stone-400">Nichts gefunden.</p>}
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </section>
            );
          })}

          <div className="flex items-center gap-4 border-t border-stone-200 pt-6">
            <button type="button" className={primary} onClick={accept} disabled={busy || !slots.length}>
              {busy ? "…" : "Übernehmen"}
            </button>
            <span className="text-xs text-stone-500">
              Setzt bei allen Rezepten „zuletzt geplant“ auf {date} und speichert den Plan.
            </span>
          </div>
        </>
      )}
    </div>
  );
}
