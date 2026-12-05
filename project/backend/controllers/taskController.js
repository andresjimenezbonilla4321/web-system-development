import taskModel from '../models/taskModel.js';
import { taskSchema } from '../schemas/taskSchema.js';

// Returns the id as a number, or null if it is not a valid id (e.g. /tasks/abc)
function parseId(rawId) {
  const id = Number(rawId);
  if (!/^\d+$/.test(rawId) || id < 1 || id > 2147483647) {
    return null;
  }
  return id;
}

function validationError(result) {
  return result.error.issues.map((issue) => issue.message).join(', ');
}

export async function getTasks(request, response) {
  try {
    const tasks = await taskModel.getTasks(request.user.id);
    response.json(tasks);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function getTaskById(request, response) {
  try {
    const id = parseId(request.params.id);
    if (id === null) {
      return response.status(400).json({ error: 'malformatted id' });
    }
    const task = await taskModel.getTaskById(id, request.user.id);
    if (!task) {
      return response.status(404).json({ error: 'task not found' });
    }
    response.json(task);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function createTask(request, response) {
  try {
    const result = taskSchema.safeParse(request.body);
    if (result.error) {
      return response.status(400).json({ error: validationError(result) });
    }
    const newTask = await taskModel.createTask(result.data, request.user.id);
    response.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function updateTask(request, response) {
  try {
    const id = parseId(request.params.id);
    if (id === null) {
      return response.status(400).json({ error: 'malformatted id' });
    }
    const result = taskSchema.safeParse(request.body);
    if (result.error) {
      return response.status(400).json({ error: validationError(result) });
    }
    const updatedTask = await taskModel.updateTask(id, result.data, request.user.id);
    if (!updatedTask) {
      return response.status(404).json({ error: 'task not found' });
    }
    response.json(updatedTask);
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}

export async function deleteTask(request, response) {
  try {
    const id = parseId(request.params.id);
    if (id === null) {
      return response.status(400).json({ error: 'malformatted id' });
    }
    const deleted = await taskModel.deleteTask(id, request.user.id);
    if (!deleted) {
      return response.status(404).json({ error: 'task not found' });
    }
    response.status(204).end();
  } catch (err) {
    console.error(err);
    response.status(500).json({ error: 'Internal server error' });
  }
}