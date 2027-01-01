import { useMemo, useState } from "react";
import { RATING_LABELS } from "@/lib/recipe-rating";
import { RATING_STATUSES, type RatingStatus } from "@/lib/recipe-taxonomy";

export interface RatingItem {
  slug: string;
  title: string;
  category: string;
  status: RatingStatus;
  lastCooked: string | null;
}

const BUTTONS: { status: RatingStatus; label: string; active: string }[] = [
  { status: "favorite", label: "★ Favorit", active: "bg-amber-500 text-white ring-amber-500" },
  { status: "good", label: "✓ gut", active: "bg-emerald-600 text-white ring-emerald-600" },
  { status: "okay", label: "~ geht so", active: "bg-sky-600 text-white ring-sky-600" },
  { status: "never", label: "✕ nie wieder", active: "bg-red-600 text-white ring-red-600" },
  { status: "untested", label: "ungetestet", active: "bg-stone-700 text-white ring-stone-700" },
];

function fold(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function Row({ item, onChange }: { item: RatingItem; onChange: (slug: string, s: RatingStatus) => void }) {
  const [saving, setSaving] = useState<RatingStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function pick(status: RatingStatus) {
    if (status === item.status || saving) return;
    setSaving(status);
    setError(null);
    try {
      const res = await fetch(`/api/rating/${encodeURIComponent(item.slug)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? res.statusText);
      onChange(item.slug, status);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(null);
    }
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 py-2.5">
      <div className="min-w-0 flex-1">
        <a href={`/recipes/${item.slug}/`} target="_blank" className="text-sm font-medium hover:underline">
          {item.title}
        </a>
        <span className="ml-2 text-xs text-stone-400">{item.category}</span>
        {item.lastCooked && <span className="ml-2 text-xs text-stone-400">· gekocht {item.lastCooked}</span>}
        {error && <p className="text-xs text-red-700">{error}</p>}
      </div>
      <div className="flex shrink-0 gap-1.5">
        {BUTTONS.map((b) => (
          <button
            key={b.status}
            type="button"
            onClick={() => pick(b.status)}
            disabled={saving !== null}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ring-1 transition disabled:opacity-50 ${
              item.status === b.status ? b.active : "bg-white text-stone-600 ring-stone-300 hover:bg-stone-100"
            }`}
          >
            {saving === b.status ? "…" : b.label}
          </button>
        ))}
      </div>
    </li>
  );
}

/**
 * Schnellauswahl für Sammel-Bewertungen (nur Dev). Ein Klick schreibt den Status
 * sofort ins Frontmatter; lastCooked bleibt unverändert, weil das Kochdatum
 * hier unbekannt ist. Für einzelne Kochabende: pnpm admin:rate.
 */
export default function RatingQuickPick({ items }: { items: RatingItem[] }) {
  const [list, setList] = useState(items);
  const [query, setQuery] = useState("");
  const [onlyUntested, setOnlyUntested] = useState(true);
  // Beim Filter "nur ungetestete" bleiben frisch bewertete sichtbar, bis neu gefiltert wird.
  const [touched, setTouched] = useState<Set<string>>(new Set());

  const counts = useMemo(() => {
    const c: Record<RatingStatus, number> = { untested: 0, favorite: 0, good: 0, okay: 0, never: 0 };
    for (const i of list) c[i.status]++;
    return c;
  }, [list]);

  const q = fold(query.trim());
  const shown = list.filter(
    (i) => (!onlyUntested || i.status === "untested" || touched.has(i.slug)) && (!q || fold(i.title).includes(q)),
  );

  function onChange(slug: string, status: RatingStatus) {
    setList((l) => l.map((i) => (i.slug === slug ? { ...i, status } : i)));
    setTouched((t) => new Set(t).add(slug));
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <input
          type="search"
          placeholder="Titel filtern"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-64 rounded-md border border-stone-300 px-3 py-2 text-sm shadow-sm focus:border-stone-500 focus:outline-none"
        />
        <label className="flex items-center gap-1.5 text-sm">
          <input
            type="checkbox"
            checked={onlyUntested}
            onChange={(e) => {
              setOnlyUntested(e.target.checked);
              setTouched(new Set());
            }}
          />
          nur ungetestete
        </label>
        <span className="text-xs text-stone-500">
          {RATING_STATUSES.map((s) => `${RATING_LABELS[s]} ${counts[s]}`).join(" · ")}
        </span>
      </div>
      {shown.length ? (
        <ul>
          {shown.map((item) => (
            <Row key={item.slug} item={item} onChange={onChange} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-stone-500">Keine Rezepte für diesen Filter.</p>
      )}
    </div>
  );
}
