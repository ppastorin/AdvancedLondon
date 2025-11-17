import { z } from "zod";

// Category types matching the PDF structure
export const categorySchema = z.enum(["A", "B", "M", "O", "P", "R", "S", "V"]);
export type Category = z.infer<typeof categorySchema>;

export const categoryNames: Record<Category, string> = {
  A: "Areas",
  B: "Buildings",
  M: "Museums",
  O: "Oddities",
  P: "Parks",
  R: "Religious",
  S: "Shopping",
  V: "Views",
};

export const categoryDescriptions: Record<Category, string> = {
  A: "Small and large areas, curious and original, to explore carefully",
  B: "Important, curious, historical buildings with nooks to explore",
  M: "Museums of all kinds: strange, classical, small, and large",
  O: "Quirks around every corner, walk with focus, and you'll catch the opportunities as they appear",
  P: "Green in all its shades, open to everyone, for everyone, including animals",
  R: "Temples, cemeteries, and spaces for reflection for all religions",
  S: "We do not want to leave empty handed",
  V: "View points to watch London from all the angles",
};

// Attraction schema
export const attractionSchema = z.object({
  id: z.string(),
  code: z.string(), // e.g., "A1", "B2", "M3"
  category: categorySchema,
  title: z.string(),
  description: z.string(),
  openingTimes: z.string(), // e.g., "Mon-Sun 10-18", "24/7"
  price: z.string(), // e.g., "Free", "£", "££"
  visitingTime: z.string(), // e.g., "15'", "60'-120'"
  nearbyAttractions: z.array(z.string()), // Array of attraction codes
  googleMapsCode: z.string(), // Plus code like "GR5X+MP London"
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  imageUrl: z.string().optional(),
});

export type Attraction = z.infer<typeof attractionSchema>;

export const insertAttractionSchema = attractionSchema.omit({ id: true });
export type InsertAttraction = z.infer<typeof insertAttractionSchema>;

// Search query schema
export const searchQuerySchema = z.object({
  q: z.string().optional(),
  category: categorySchema.optional(),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;
