import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export const api = axios.create({
  baseURL
});

export async function requestPasswordReset(email) {
  return api.post("/api/auth/forgot-password", { email });
}

export async function validateToken(token) {
  return api.get("/api/auth/validate-reset", { params: { token } });
}

export async function resetPassword(token, password) {
  return api.post("/api/auth/reset-password", { token, password });
}
