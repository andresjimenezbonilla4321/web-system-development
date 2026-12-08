// models/userModel.js
// Users are stored in memory: { id, username, passwordHash }
const users = [];
let nextId = 1;

function getUserByUsername(username) {
  return users.find((user) => user.username === username) ?? null;
}

function createUser({ username, passwordHash }) {
  const user = { id: nextId++, username, passwordHash };
  users.push(user);
  return { id: user.id, username: user.username };
}

export default { getUserByUsername, createUser };
