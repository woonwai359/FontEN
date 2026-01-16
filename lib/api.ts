// FRONTEND: lib/api.ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001", // ← ชี้ไป BACKEND
  withCredentials: true,
});

 