import { useState } from "react";
import { FREEZABLE_VALUES, KID_FRIENDLY_VALUES, METHODS, PROTEINS } from "@/lib/recipe-taxonomy";
import type { Planning } from "@/lib/content/planning-frontmatter";

export interface ReviewItem {
  slug: string;
  title: string;
  category: string;
  servings: number | null;
  planning: Planning;
  confidence: string | null;
  reasoning: string | null;
  uncertainFields: string[];
  missingInfo: string | null;
}

const UNCERTAIN_BOX = "rounded-md bg-amber-50 p-2 ring-1 ring-amber-300";

const CONF_STYLE: Record<string, string> = {
  low: "bg-red-100 text-red-800",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-emerald-100 text-emerald-800",
};

const input =
  "w-full rounded-md border border-stone-300 px-3 py-2 text-sm shadow-sm focus:border-stone-500 focus:outline-none";
const label = "mb-1 block text-xs font-medium uppercase tracking-wide text-stone-500";

function toggle<T extends string>(list: T[] | undefined, v: T): T[] {
  const cur = list ?? [];
  return cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v];
}

function ReviewCard({ item, onDone }: { item: ReviewItem; onDone: (slug: string) => void }) {
  const [p, setP] = useState<Planning>(item.planning);
  const [servings, setServings] = useState(item.servings?.toString() ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (patch: Partial<Planning>) => setP((prev) => ({ ...prev, ...patch }));
  const box = (field: string) => (item.uncertainFields.includes(field) ? UNCERTAIN_BOX : "");
  const mark = (field: string) =>
    item.uncertainFields.includes(field) ? <span className="ml-1 normal-case text-amber-700">· unsicher</span> : null;

  async function save() {
    setSaving(true);
    setError(null);
    try {
      const s = servings.trim() ? Number(servings) : null;
      const res = await fetch(`/api/review/${encodeURIComponent(item.slug)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planning: p, servings: s !== item.servings ? s : undefined }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? res.statusText);
      onDone(item.slug);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setSaving(false);
    }
  }

  return (
    <article className="space-y-4 rounded-lg border border-stone-200 p-5">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <a href={`/recipes/${item.slug}/`} target="_blank" className="text-base font-semibold hover:underline">
            {item.title}
          </a>
          <span className="ml-2 text-xs text-stone-400">{item.category}</span>
        </div>
        <span className={`rounded px-2 py-0.5 text-xs font-medium ${CONF_STYLE[item.confidence ?? ""] ?? "bg-stone-100 text-stone-600"}`}>
          {item.confidence ?? "unbekannt"}
        </span>
      </header>
      {item.reasoning && <p className="text-sm italic text-stone-600">{item.reasoning}</p>}
      {item.missingInfo && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-800">Fehlt: {item.missingInfo}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className={box("freezable")}>
          <span className={label}>Einfrieren{mark("freezable")}</span>
          <select className={input} value={p.freezable ?? ""} onChange={(e) => set({ freezable: e.target.value as Planning["freezable"] })}>
            {FREEZABLE_VALUES.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          {p.freezable === "partial" && (
            <input className={`${input} mt-2`} placeholder="Was wird eingefroren, was frisch?" value={p.freezeNote ?? ""} onChange={(e) => set({ freezeNote: e.target.value })} />
          )}
        </div>
        <div className={box("kidFriendly")}>
          <span className={label}>Kinder (3 J.){mark("kidFriendly")}</span>
          <select className={input} value={p.kidFriendly ?? ""} onChange={(e) => set({ kidFriendly: e.target.value as Planning["kidFriendly"] })}>
            {KID_FRIENDLY_VALUES.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          {p.kidFriendly === "adaptable" && (
            <input className={`${input} mt-2`} placeholder="Anpassung fürs Kind" value={p.kidNote ?? ""} onChange={(e) => set({ kidNote: e.target.value })} />
          )}
        </div>
      </div>

      <fieldset className={box("protein")}>
        <span className={label}>Protein{mark("protein")}</span>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {PROTEINS.map((v) => (
            <label key={v} className="flex items-center gap-1.5">
              <input type="checkbox" checked={p.protein?.includes(v) ?? false} onChange={() => set({ protein: toggle(p.protein, v) })} />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={box("method")}>
        <span className={label}>Geräte{mark("method")}</span>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {METHODS.map((v) => (
            <label key={v} className="flex items-center gap-1.5">
              <input type="checkbox" checked={p.method?.includes(v) ?? false} onChange={() => set({ method: toggle(p.method, v) })} />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-6 text-sm">
        <label className={`flex items-center gap-1.5 ${box("batchFriendly")}`}>
          <input type="checkbox" checked={p.batchFriendly ?? false} onChange={(e) => set({ batchFriendly: e.target.checked })} />
          Batch-tauglich{mark("batchFriendly")}
        </label>
        <label className={`flex items-center gap-2 ${box("servings")}`}>
          Portionen
          <input className="w-20 rounded-md border border-stone-300 px-2 py-1 text-sm" type="number" min={1} value={servings} onChange={(e) => setServings(e.target.value)} />
          {p.servingsEstimated && <span className="text-xs text-stone-400">(geschätzt)</span>}
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
        >
          {saving ? "Speichert …" : "Geprüft"}
        </button>
        {error && <span className="text-sm text-red-700">{error}</span>}
      </div>
    </article>
  );
}

export default function PlanningReview({ items }: { items: ReviewItem[] }) {
  const [open, setOpen] = useState(items);
  if (!open.length) return <p className="text-sm text-stone-500">Alles geprüft.</p>;
  return (
    <div className="space-y-6">
      {open.map((item) => (
        <ReviewCard key={item.slug} item={item} onDone={(slug) => setOpen((l) => l.filter((x) => x.slug !== slug))} />
      ))}
    </div>
  );
}
