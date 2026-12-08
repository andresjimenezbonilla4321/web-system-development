// controllers/userController.js
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import { userSchema } from '../schemas/userSchema.js';

export async function signUp(request, response) {
  const result = userSchema.safeParse(request.body);
  if (result.error) {
    const message = result.error.issues.map((issue) => issue.message).join(', ');
    return response.status(400).json({ error: message });
  }

  const { username, password } = result.data;
  if (userModel.getUserByUsername(username)) {
    return response.status(409).json({ error: 'username already taken' });
  }

  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);
  const newUser = userModel.createUser({ username, passwordHash });
  response.status(201).json(newUser);
}

export async function login(request, response) {
  const { username, password } = request.body ?? {};
  if (!username || !password) {
    return response.status(401).json({ error: 'invalid username or password' });
  }

  const user = userModel.getUserByUsername(username);
  const passwordCorrect = user === null
    ? false
    : await bcrypt.compare(password, user.passwordHash);

  if (!(user && passwordCorrect)) {
    return response.status(401).json({ error: 'invalid username or password' });
  }

  const userForToken = {
    username: user.username,
    id: user.id,
  };

  // token expires in 60*60 seconds, that is, in one hour
  const token = jwt.sign(userForToken, process.env.SECRET, { expiresIn: 60 * 60 });

  response.status(200).json({ token, username: user.username });
}

export function getProfile(request, response) {
  response.json({ id: request.user.id, username: request.user.username });
}
