import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// Obtener notas
export const getActiveNotes = () => axios.get(`${API_URL}/active`);
export const getArchivedNotes = () => axios.get(`${API_URL}/archived`);

// Crear
export const createNote = (note) => axios.post(API_URL, note);

// Actualizar
export const updateNote = (id, note) =>
  axios.put(`${API_URL}/${id}`, note);

// Eliminar
export const deleteNote = (id) =>
  axios.delete(`${API_URL}/${id}`);

// Archivar / desarchivar
export const archiveNote = (id) =>
  axios.post(`${API_URL}/${id}/archive`);

export const unarchiveNote = (id) =>
  axios.post(`${API_URL}/${id}/unarchive`);