import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Greeting API endpoint
  app.get("/api/greeting", (_req, res) => {
    try {
      const greetings = [
        "Hello from TypeScript Express server! 🚀",
        "Greetings from the backend! 👋",
        "TypeScript + Express = ❤️",
        "Full-stack Hello World! 🌍",
        "React + Node.js working together! ⚛️"
      ];
      
      const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
      
      res.json({
        message: randomGreeting,
        timestamp: new Date().toISOString(),
        status: "success"
      });
    } catch (error) {
      res.status(500).json({
        message: "Internal server error",
        timestamp: new Date().toISOString(),
        status: "error"
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || "development"
    });
  });

  // Status endpoint
  app.get("/api/status", (_req, res) => {
    res.json({
      server: "running",
      typescript: "compiled",
      timestamp: new Date().toISOString(),
      version: "1.0.0"
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
