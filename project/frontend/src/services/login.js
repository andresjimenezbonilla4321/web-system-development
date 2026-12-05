import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const loginUrl = `${baseUrl}/users/login`;

const login = async (credentials) => {
  const response = await axios.post(loginUrl, credentials);
  return response.data;
};

export default { login };