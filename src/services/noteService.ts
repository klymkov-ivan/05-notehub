import axios from "axios";
import type { NewNote, NoteListResponse } from "../types/note";

const baseUrl = "https://notehub-public.goit.study/api/notes";
const options = {
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTES_API_KEY}`,
  },
};

export const fetchNotes = async () => {
  const response = await axios.get(baseUrl, options);
  return response.data;
};

export const createNote = async (newNote: NewNote) => {
  const response = await axios.post(`${baseUrl}/${newNote}`, options);
  return response.data;
};

export const deleteNote = async (noteIdToDelete: string): Promise<void> => {
  const response = await axios.delete(`${baseUrl}/${noteIdToDelete}`, options);
  return response.data;
};

export const fetchSearchNotes = async (searchText: string) => {
  const response = await axios.get<NoteListResponse>(baseUrl, {
    params: {
      q: searchText,
    },
  });
  return response.data;
};
