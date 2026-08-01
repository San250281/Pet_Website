import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client lazily or safely
  let ai: GoogleGenAI | null = null;
  const getAi = () => {
    if (!ai && process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return ai;
  };

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "PetLynk Platform API" });
  });

  // Contact Form Submission API for Aggregators & Partners
  app.post("/api/contact", (req, res) => {
    const { name, email, phone, category, company, message, petDetails } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: name, email, and message are required.",
      });
    }

    console.log("[PetLynk Aggregator Contact Submission]", {
      timestamp: new Date().toISOString(),
      name,
      email,
      phone,
      category, // e.g. "Aggregator Partnership", "Provider Onboarding", "Customer Support"
      company,
      message,
      petDetails,
      targetEmail: "petlynk9@gmail.com",
    });

    return res.json({
      success: true,
      ticketId: `PL-TKT-${Math.floor(100000 + Math.random() * 900000)}`,
      recipient: "petlynk9@gmail.com",
      message: "Thank you for reaching out to PetLynk Pvt. Ltd. Our team will get in touch within 24 hours.",
    });
  });

  // AI Pet Care Concierge Proxy via Gemini API
  app.post("/api/ai/assistant", async (req, res) => {
    try {
      const { prompt, petContext } = req.body;
      const client = getAi();

      if (!client) {
        // Fallback response if GEMINI_API_KEY is missing
        return res.json({
          reply: `Hello! I am PetLynk AI Concierge. Based on your request regarding "${prompt?.slice(0, 40)}...", I recommend scheduling a routine grooming session or consulting one of our verified local vets in Bengaluru / Mumbai. Contact us at petlynk9@gmail.com for custom aggregator packages!`,
          fallback: true,
        });
      }

      const systemInstruction = `You are PetLynk AI Concierge - an expert pet care advisor for PetLynk Pvt. Ltd. (India's leading pet care platform aggregator).
Provide warm, helpful, and professional advice for dog, cat, and exotic pet owners.
Recommend services available on PetLynk (Vet Consultations, Grooming at Home, Dog Walking, Boarding, Training, Pet Taxi).
If relevant, remind the user that aggregators and service providers can connect with PetLynk team at petlynk9@gmail.com.
Keep responses engaging, structured, and easy to read.`;

      const contents = petContext
        ? `Pet Details: Name: ${petContext.name || 'Pet'}, Type: ${petContext.type || 'Dog/Cat'}, Breed: ${petContext.breed || 'N/A'}\nUser Query: ${prompt}`
        : prompt;

      const response = await client.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents || "Give me top 3 essential care tips for a new puppy in India.",
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({
        reply: response.text || "I am here to help you care for your pet! How else can PetLynk assist you today?",
        fallback: false,
      });
    } catch (error: any) {
      console.error("Gemini API Error:", error?.message || error);
      return res.status(500).json({
        error: "Failed to generate AI advice",
        reply: "PetLynk AI Concierge is currently updating. Please browse our verified service providers or drop an email to petlynk9@gmail.com!",
      });
    }
  });

  // Serve Vite development or Static build
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PetLynk server running on http://localhost:${PORT}`);
  });
}

startServer();
