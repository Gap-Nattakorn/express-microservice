import { HttpError } from "../../utils/http-error.js";
import {
  createUser,
  findAllUsers,
  findUserByEmail,
  findUserById
} from "./users.repository.js";

export async function listUsers() {
  return findAllUsers();
}

export async function getUser(id) {
  const user = await findUserById(id);

  if (!user) {
    throw new HttpError(404, "User not found");
  }

  return user;
}

export async function registerUser(input) {
  const email = input.email?.trim().toLowerCase();
  const name = input.name?.trim();

  if (!email || !name) {
    throw new HttpError(400, "Email and name are required");
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new HttpError(409, "Email is already registered");
  }

  return createUser({ email, name });
}
