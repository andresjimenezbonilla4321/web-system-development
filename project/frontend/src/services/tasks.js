import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const tasksUrl = `${baseUrl}/tasks`;

let token = null;

const setToken = (newToken) => {
  token = `Bearer ${newToken}`;
};

const getConfig = () => ({
  headers: { Authorization: token },
});

const getAll = async () => {
  const response = await axios.get(tasksUrl, getConfig());
  return response.data;
};

const getById = async (id) => {
  const response = await axios.get(`${tasksUrl}/${id}`, getConfig());
  return response.data;
};

const create = async (newTask) => {
  const response = await axios.post(tasksUrl, newTask, getConfig());
  return response.data;
};

const update = async (id, changedTask) => {
  const response = await axios.put(`${tasksUrl}/${id}`, changedTask, getConfig());
  return response.data;
};

const remove = async (id) => {
  await axios.delete(`${tasksUrl}/${id}`, getConfig());
};

export default { setToken, getAll, getById, create, update, remove };