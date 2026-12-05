import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';
import { userSchema } from '../schemas/userSchema.js';

export async function signUp(request, response) {
  try {
    const result = userSchema.safeParse(request.body);
    if (result.error) {
      const message = result.error.issues.map((issue) => issue.message).join(', ');
      return response.status(400).json({ error: message });
    }

    const { username, password } = result.data;
    if (await userModel.getUserByUsername(username)) {
      return response.status(409).json({ error: 'username already taken' });
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    const newUser = await userModel.createUser({ username, password: passwordHash });
    response.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function login(request, response) {
  try {
    const { username, password } = request.body ?? {};
    if (!username || !password) {
      return response.status(401).json({ error: 'invalid username or password' });
    }

    const user = await userModel.getUserByUsername(username);
    const passwordCorrect = user === null
      ? false
      : await bcrypt.compare(password, user.password);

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
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}