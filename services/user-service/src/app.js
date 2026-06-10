import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { usersRouter } from "./modules/users/users.routes.js";
import { pool } from "./db/pool.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan(config.env === "production" ? "combined" : "dev"));

  app.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: "user-service"
    });
  });

  app.get("/ready", async (_req, res, next) => {
    try {
      await pool.query("SELECT 1");
      res.status(200).json({
        status: "ready"
      });
    } catch (error) {
      next(error);
    }
  });

  app.use("/users", usersRouter);
  app.use((_req, res) => {
    res.status(404).json({
      message: "Route not found"
    });
  });
  app.use(errorHandler);

  return app;
}
