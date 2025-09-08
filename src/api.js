import axios from "axios";

export const api = axios.create({
  baseURL: "https://jobposting-backend-2.onrender.com/api",
  headers: { "Content-Type": "application/json" },
});
