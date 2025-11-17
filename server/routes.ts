import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { categorySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // GET /api/attractions - Get all attractions or filter by category
  app.get("/api/attractions", async (req, res) => {
    try {
      const { category } = req.query;

      if (category) {
        // Validate category
        const validatedCategory = categorySchema.safeParse(category);
        if (!validatedCategory.success) {
          return res.status(400).json({ error: "Invalid category" });
        }
        
        const attractions = await storage.getAttractionsByCategory(validatedCategory.data);
        return res.json(attractions);
      }

      const attractions = await storage.getAllAttractions();
      res.json(attractions);
    } catch (error) {
      console.error("Error fetching attractions:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // GET /api/attractions/:code - Get attraction by code
  app.get("/api/attractions/:code", async (req, res) => {
    try {
      const { code } = req.params;
      const attraction = await storage.getAttractionByCode(code);

      if (!attraction) {
        return res.status(404).json({ error: "Attraction not found" });
      }

      res.json(attraction);
    } catch (error) {
      console.error("Error fetching attraction:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // GET /api/search - Search attractions
  app.get("/api/search", async (req, res) => {
    try {
      const { q } = req.query;

      if (!q || typeof q !== "string") {
        return res.status(400).json({ error: "Search query required" });
      }

      const results = await storage.searchAttractions(q);
      res.json(results);
    } catch (error) {
      console.error("Error searching attractions:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // GET /api/categories - Get all categories with counts
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
