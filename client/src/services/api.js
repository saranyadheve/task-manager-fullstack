import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;

export const authAPI = {
  register: (name, email, password) =>
    axios.post(`${API_URL}/users`, {
      name,
      email,
      password,
    }),

  login: (email, password) =>
    axios.post(`${API_URL}/users/login`, {
      email,
      password,
    }),

  getMe: () =>
    axios.get(`${API_URL}/users/me`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    }),
};
