import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // baseURL (B capital)
  withCredentials: true,            // withCredentials (s laga hai)
});

export default api;