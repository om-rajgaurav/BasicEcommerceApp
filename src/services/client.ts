import axios from 'axios';

// const base_url = 'http://172.20.10.3:3000';
const base_url = "http://localhost:3000"

const client = axios.create({
  baseURL: base_url,
});

client.interceptors.request.use(
  config => {
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

client.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    return Promise.reject(error);
  },
);

export default client;
