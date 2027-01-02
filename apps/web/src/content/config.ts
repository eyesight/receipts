import { defineCollection, z } from "astro:content";
import { recipeImageSchema } from "@recipes/shared";
import {
  FREEZABLE_VALUES,
  KID_FRIENDLY_VALUES,
  PROTEINS,
  METHODS,
  RATING_STATUSES,
} from "../lib/recipe-taxonomy";

// Feste Listen, damit Skripte und UI sie teilen (Quelle: lib/recipe-taxonomy.ts).
export * from "../lib/recipe-taxonomy";

// Coerce YAML null → undefined and numbers → string for amount fields.
const str = z
  .union([z.string(), z.number()])
  .nullish()
  .transform((v) => (v != null ? String(v) : undefined));

const num = z
  .number()
  .nullish()
  .transform((v) => v ?? undefined);

const contentIngredientSchema = z.object({
  name: z.string().min(1),
  amount: str,
  unit: str,
  note: str,
  isOptional: z.boolean().default(false),
  group: str,
});

const contentStepSchema = z.object({
  order: z.number().int().positive(),
  text: z.string().min(1),
  imageUrl: str,
  title: str,
  tip: str,
  duration: num,
});

// ─── Essensplaner ─────────────────────────────────────────────────────────────
// Alle Felder optional, damit bestehende Rezepte ohne diese Blöcke weiter bauen.

const optionalDate = z.coerce
  .date()
  .nullish()
  .transform((v) => v ?? undefined);

const planningSchema = z.object({
  freezable: z.enum(FREEZABLE_VALUES).optional(),
  freezeNote: str,
  kidFriendly: z.enum(KID_FRIENDLY_VALUES).optional(),
  kidNote: str,
  protein: z.array(z.enum(PROTEINS)).optional(),
  method: z.array(z.enum(METHODS)).optional(),
  batchFriendly: z.boolean().optional(),
  servingsEstimated: z.boolean().optional(),
  aiTagged: z
    .object({
      model: z.string(),
      date: z.string(),
      reviewed: z.boolean(),
    })
    .optional(),
});

const ratingSchema = z.object({
  status: z.enum(RATING_STATUSES).default("untested"),
  lastCooked: optionalDate,
  lastPlanned: optionalDate,
  notes: str,
});

// Herkunft eines von einer Webseite importierten Rezepts. Ist `source` gesetzt,
// zeigt die öffentliche Seite die Zubereitung nicht an, sondern verlinkt das Original.
const sourceSchema = z.object({
  url: z.string().url(),
  name: str,
});

const recipes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string().min(1).max(255),
    description: str,
    category: str,
    tags: z.array(z.string()).default([]),
    servings: num,
    prepTime: num,
    cookTime: num,
    difficulty: z
      .enum(["easy", "medium", "hard"])
      .nullish()
      .transform((v) => v ?? undefined),
    image: str,
    ingredients: z.array(contentIngredientSchema),
    steps: z.array(contentStepSchema),
    images: z.array(recipeImageSchema).default([]),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    source: sourceSchema.optional(),
    planning: planningSchema.optional(),
    rating: ratingSchema.optional(),
  }),
});

export const collections = { recipes };
