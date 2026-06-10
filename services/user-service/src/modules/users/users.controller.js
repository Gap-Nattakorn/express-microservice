import { getUser, listUsers, registerUser } from "./users.service.js";

export async function listUsersHandler(_req, res, next) {
  try {
    const users = await listUsers();
    res.status(200).json({ data: users });
  } catch (error) {
    next(error);
  }
}

export async function getUserHandler(req, res, next) {
  try {
    const user = await getUser(req.params.id);
    res.status(200).json({ data: user });
  } catch (error) {
    next(error);
  }
}

export async function createUserHandler(req, res, next) {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({ data: user });
  } catch (error) {
    next(error);
  }
}
