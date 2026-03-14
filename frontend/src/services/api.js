import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// ── Notes API ────────────────────────────
export const notesAPI = {
  // Get all notes (with optional filters)
  getAll: (params = {}) => API.get("/notes", { params }),

  // Get single note
  getById: (id) => API.get(`/notes/${id}`),

  // Create note
  create: (data) => API.post("/notes", data),

  // Update note
  update: (id, data) => API.put(`/notes/${id}`, data),

  // Toggle pin
  togglePin: (id) => API.patch(`/notes/${id}/pin`),

  // Delete note
  delete: (id) => API.delete(`/notes/${id}`),

  // Delete all
  deleteAll: () => API.delete("/notes"),
};

export default API;
