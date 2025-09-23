import axios from "axios";
import type { Note, NoteListResponse, NewNote } from "../types/note";

const baseUrl = "https://notehub-public.goit.study/api/notes";
const headers = {
  Authorization: `Bearer ${import.meta.env.VITE_NOTES_API_KEY}`,
  "Content-Type": "application/json",
};

export type NotesQuery = {
  page: number; // 1-based
  perPage: number; // скільки на сторінку
  search?: string; // <-- бекендове поле
  tag?: "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";
  sortBy?: "created" | "updated";
};

export async function fetchNotes(params: NotesQuery) {
  const { data } = await axios.get<NoteListResponse>(baseUrl, {
    headers,
    params, // ?page=&perPage=&search=&tag=&sortBy=
  });
  return data;
}

export async function createNote(newNote: NewNote) {
  const { data } = await axios.post<Note>(baseUrl, newNote, { headers });
  return data;
}

export async function deleteNote(id: string) {
  await axios.delete(`${baseUrl}/${id}`, { headers });
}
