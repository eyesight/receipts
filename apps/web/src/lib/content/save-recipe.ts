import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { parse } from 'yaml';
import { isDeepStrictEqual } from 'util';

export interface RecipeFileData {
  title: string;
  description?: string | null;
  category?: string | null;
  tags?: string[];
  servings?: number | null;
  prepTime?: number | null;
  cookTime?: number | null;
  difficulty?: 'easy' | 'medium' | 'hard' | null;
  image?: string | null;
  /** Herkunft bei Web-Importen. Beim Update bleibt eine bestehende Quelle erhalten, wenn leer. */
  source?: { url: string; name?: string | null } | null;
  ingredients: Array<{
    name: string;
    amount?: string | number | null;
    unit?: string | null;
    note?: string | null;
    isOptional?: boolean;
    group?: string | null;
  }>;
  steps: Array<{
    order: number;
    text: string;
    title?: string | null;
    tip?: string | null;
    duration?: number | null;
  }>;
}

/**
 * YAML-Skalar als JSON-String. JSON ist gültiges YAML und codiert Zeilenumbrüche
 * als \n – ein `|`-Block bräuchte eine von der Verschachtelung abhängige Einrückung.
 */
function q(value: string | null | undefined): string {
  if (value == null || value === '') return '""';
  return JSON.stringify(value);
}

function sourceYaml(source: RecipeFileData['source']): string[] {
  if (!source?.url) return [];
  return [
    'source:',
    `  url: ${q(source.url)}`,
    ...(source.name ? [`  name: ${q(source.name)}`] : []),
  ];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function uniqueSlug(base: string, contentDir: string): string {
  let slug = base || 'recipe';
  let i = 1;
  while (existsSync(join(contentDir, `${slug}.md`))) {
    slug = `${base}-${i++}`;
  }
  return slug;
}

const contentDir = () => join(process.cwd(), 'src', 'content', 'recipes');
const today = () => new Date().toISOString().split('T')[0];

/** Frontmatter-Zeilen der Felder, die Formular, OCR und Import verwalten. */
function managedLines(data: RecipeFileData): { head: string[]; body: string[] } {
  const tags = data.tags ?? [];

  const ingredientsYaml = data.ingredients.length
    ? data.ingredients.map(ing => {
        const amt = ing.amount != null
          ? (typeof ing.amount === 'number'
              ? (ing.amount % 1 === 0 ? String(Math.floor(ing.amount)) : String(ing.amount))
              : ing.amount)
          : null;
        const parts: string[] = [];
        if (amt != null) parts.push(`  - amount: ${q(amt)}`);
        else parts.push(`  -`);
        if (ing.unit) parts.push(`    unit: ${q(ing.unit)}`);
        parts.push(`    name: ${q(ing.name)}`);
        if (ing.note) parts.push(`    note: ${q(ing.note)}`);
        if (ing.isOptional) parts.push(`    isOptional: true`);
        if (ing.group) parts.push(`    group: ${q(ing.group)}`);
        return parts.join('\n');
      }).join('\n')
    : '  []';

  const stepsYaml = data.steps.length
    ? data.steps.map(step => {
        const parts = [`  - order: ${step.order}`, `    text: ${q(step.text)}`];
        if (step.title) parts.push(`    title: ${q(step.title)}`);
        if (step.tip) parts.push(`    tip: ${q(step.tip)}`);
        if (step.duration) parts.push(`    duration: ${step.duration}`);
        return parts.join('\n');
      }).join('\n')
    : '  []';

  const tagsYaml = tags.length
    ? tags.map(t => `  - ${q(t)}`).join('\n')
    : '  []';

  return {
    head: [
      `title: ${q(data.title)}`,
      ...(data.description ? [`description: ${q(data.description)}`] : []),
      ...(data.category ? [`category: ${q(data.category)}`] : []),
      `tags:`,
      tagsYaml,
      ...(data.servings != null ? [`servings: ${data.servings}`] : []),
      ...(data.prepTime != null ? [`prepTime: ${data.prepTime}`] : []),
      ...(data.cookTime != null ? [`cookTime: ${data.cookTime}`] : []),
      ...(data.difficulty != null ? [`difficulty: ${data.difficulty}`] : []),
      ...(data.image ? [`image: ${q(data.image)}`] : []),
      ...sourceYaml(data.source),
    ],
    body: [`ingredients:`, ingredientsYaml, `steps:`, stepsYaml],
  };
}

/** Top-Level-Schlüssel, die `managedLines` komplett neu schreibt (inkl. Datumsfelder). */
const MANAGED_KEYS = new Set([
  'title', 'description', 'category', 'tags', 'servings', 'prepTime', 'cookTime',
  'difficulty', 'image', 'ingredients', 'steps', 'createdAt', 'updatedAt',
]);

/** Zerlegt Frontmatter-Text in Top-Level-Blöcke (Schlüssel + eingerückte Folgezeilen), wortgetreu. */
function splitTopLevel(fm: string): Array<{ key: string | null; text: string }> {
  const blocks: Array<{ key: string | null; text: string }> = [];
  for (const line of fm.split('\n')) {
    const m = line.match(/^([A-Za-z_][\w-]*)\s*:/);
    if (m || blocks.length === 0) blocks.push({ key: m ? m[1] : null, text: line });
    else blocks[blocks.length - 1].text += `\n${line}`;
  }
  return blocks;
}

export function saveRecipeToFile(data: RecipeFileData): { slug: string; title: string } {
  const dir = contentDir();
  mkdirSync(dir, { recursive: true });

  const slug = uniqueSlug(slugify(data.title), dir);
  const { head, body } = managedLines(data);

  const lines = [
    '---',
    ...head,
    ...body,
    `images: []`,
    `createdAt: ${today()}`,
    `updatedAt: ${today()}`,
    '---',
    '',
  ].join('\n');

  writeFileSync(join(dir, `${slug}.md`), lines, 'utf-8');
  return { slug, title: data.title };
}

/**
 * Ersetzt nur die Felder aus `RecipeFileData`. Alles andere – planning, rating,
 * images, source (wenn nicht übergeben), unbekannte Schlüssel und der Markdown-Text
 * unter dem Frontmatter – bleibt wortgetreu erhalten. Nach dem Schreiben wird neu
 * geparst und geprüft, dass die erhaltenen Werte unverändert sind.
 */
export function updateRecipeFile(slug: string, data: RecipeFileData): { slug: string; title: string } {
  const filePath = join(contentDir(), `${slug}.md`);

  let createdAt = today();
  let preserved: string[] = [];
  let markdownBody = '';
  let before: Record<string, unknown> = {};

  if (existsSync(filePath)) {
    const existing = readFileSync(filePath, 'utf-8');
    const m = existing.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
    if (!m) throw new Error(`${slug}.md: Frontmatter nicht lesbar – Datei wird nicht überschrieben`);
    markdownBody = existing.slice(m[0].length);
    before = (parse(m[1]) as Record<string, unknown> | null) ?? {};
    if (before.createdAt != null) {
      const c = m[1].match(/^createdAt:\s*(.+)$/m);
      if (c) createdAt = c[1].trim();
    }
    const replaced = new Set(MANAGED_KEYS);
    if (data.source !== undefined) replaced.add('source');
    preserved = splitTopLevel(m[1])
      .filter(b => b.key === null ? b.text.trim() !== '' : !replaced.has(b.key))
      .map(b => b.text.replace(/\n+$/, ''));
  }

  const { head, body } = managedLines(data);
  const hasImages = preserved.some(t => /^images\s*:/.test(t));

  const fm = [
    ...head,
    ...body,
    ...preserved,
    ...(hasImages ? [] : [`images: []`]),
    `createdAt: ${createdAt}`,
    `updatedAt: ${today()}`,
  ].join('\n');

  // Sicherheitsnetz: gültiges YAML, erhaltene Werte identisch.
  const after = (parse(fm) as Record<string, unknown> | null) ?? {};
  for (const key of Object.keys(before)) {
    if (MANAGED_KEYS.has(key) || (key === 'source' && data.source !== undefined)) continue;
    if (!isDeepStrictEqual(before[key], after[key])) {
      throw new Error(`${slug}.md: Feld "${key}" würde sich ändern – Datei wird nicht überschrieben`);
    }
  }

  writeFileSync(filePath, `---\n${fm}\n---\n${markdownBody}`, 'utf-8');
  return { slug, title: data.title };
}
