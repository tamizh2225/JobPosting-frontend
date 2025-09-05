import axios from "axios";

export const api = axios.create({
  baseURL: "https://jobposting-backend-qdtu.onrender.com",
  headers: { "Content-Type": "application/json" },
});
