import { z } from "zod";
import { rawProperties } from "../data/properties";

const RawPropertySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string().nullable().optional(),
  price: z.number().nullable().optional(),
  city: z.string().nullable().optional(),
  bedrooms: z.number().nullable().optional(),
  bathrooms: z.number().nullable().optional(),
  image: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
});

export type Property = {
  id: string;
  slug: string;
  title: string;
  price: number | null;
  city: string;
  bedrooms: number | null;
  bathrooms: number | null;
  image: string;
  description: string;
  degraded: boolean;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200";

function normalizeProperty(input: unknown): Property | null {
  const result = RawPropertySchema.safeParse(input);

  if (!result.success) {
    const raw = input as Record<string, unknown>;

    if (
      typeof raw?.id !== "string" ||
      typeof raw?.slug !== "string"
    ) {
      return null;
    }

    return {
      id: raw.id,
      slug: raw.slug,
      title:
        typeof raw.title === "string"
          ? raw.title
          : "Property details unavailable",
      price:
        typeof raw.price === "number"
          ? raw.price
          : null,
      city:
        typeof raw.city === "string"
          ? raw.city
          : "Location unavailable",
      bedrooms:
        typeof raw.bedrooms === "number"
          ? raw.bedrooms
          : null,
      bathrooms:
        typeof raw.bathrooms === "number"
          ? raw.bathrooms
          : null,
      image:
        typeof raw.image === "string" && raw.image.length > 0
          ? raw.image
          : FALLBACK_IMAGE,
      description:
        typeof raw.description === "string"
          ? raw.description
          : "Additional property information is currently unavailable.",
      degraded: true,
    };
  }

  const property = result.data;

  return {
    id: property.id,
    slug: property.slug,
    title: property.title ?? "Property details unavailable",
    price: property.price ?? null,
    city: property.city ?? "Location unavailable",
    bedrooms: property.bedrooms ?? null,
    bathrooms: property.bathrooms ?? null,
    image: property.image || FALLBACK_IMAGE,
    description:
      property.description ??
      "Additional property information is currently unavailable.",
    degraded:
      !property.title ||
      property.price == null ||
      !property.image,
  };
}

export async function getProperties(): Promise<Property[]> {
  return rawProperties
    .map(normalizeProperty)
    .filter((property): property is Property => property !== null);
}

export async function getProperty(
  slug: string,
): Promise<Property | null> {
  const properties = await getProperties();

  return (
    properties.find((property) => property.slug === slug) ??
    null
  );
}
