//axios para hacer peticiones HTTP a la API de tareas
import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const tasksUrl = `${baseUrl}/tasks`;

const getAll = async () => {
  const response = await axios.get(tasksUrl);
  return response.data;
};

const getById = async (id) => {
  const response = await axios.get(`${tasksUrl}/${id}`);
  return response.data;
};

const create = async (newTask) => {
  const response = await axios.post(tasksUrl, newTask);
  return response.data;
};

const update = async (id, changedTask) => {
  const response = await axios.put(`${tasksUrl}/${id}`, changedTask);
  return response.data;
};

const remove = async (id) => {
  await axios.delete(`${tasksUrl}/${id}`);
};

export default { getAll, getById, create, update, remove };