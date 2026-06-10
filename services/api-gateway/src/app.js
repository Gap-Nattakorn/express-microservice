import cors from "cors";
import express from "express";
import helmet from "helmet";
import { createProxyMiddleware } from "http-proxy-middleware";
import morgan from "morgan";
import { config } from "./config.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(morgan(config.env === "production" ? "combined" : "dev"));

  app.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: "api-gateway"
    });
  });

  app.use(
    "/api/users",
    createProxyMiddleware({
      target: config.services.users,
      changeOrigin: true,
      pathRewrite: {
        "^/api/users": "/users"
      }
    })
  );

  app.use((_req, res) => {
    res.status(404).json({
      message: "Route not found"
    });
  });

  return app;
}
