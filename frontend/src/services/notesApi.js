import api from "../lib/api";

export const getNotes = async () => {
  const response = await api.get("/api/notes");
  return response.data;
};

export const getNoteById = async (id) => {
  const response = await api.get(`/api/notes/${id}`);
  return response.data;
};

export const createNote = async (data) => {
  const response = await api.post("/api/notes", data);
  return response.data;
};

export const updateNote = async (id, data) => {
  const response = await api.put(`/api/notes/${id}`, data);
  return response.data;
};

export const deleteNote = async (id) => {
  const response = await api.delete(`/api/notes/${id}`);
  return response.data;
};
