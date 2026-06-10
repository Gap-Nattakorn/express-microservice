import { Router } from "express";
import {
  createUserHandler,
  getUserHandler,
  listUsersHandler
} from "./users.controller.js";

export const usersRouter = Router();

usersRouter.get("/", listUsersHandler);
usersRouter.post("/", createUserHandler);
usersRouter.get("/:id", getUserHandler);
