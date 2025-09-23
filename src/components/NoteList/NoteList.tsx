// src/components/NoteList/NoteList.tsx
import css from "./NoteList.module.css";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchNotes, deleteNote } from "../../services/noteService";
import type { NoteListResponse, Note } from "../../types/note";

export default function NoteList() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery<NoteListResponse>({
    queryKey: ["notes"],
    queryFn: fetchNotes,
  });

  // Мутація для видалення
  const mutation = useMutation({
    mutationFn: (noteId: string) => deleteNote(noteId),
    onSuccess: () => {
      // після видалення інвалідовуємо кеш, щоб підтягнути оновлений список
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  if (isLoading) return <p>Loading notes...</p>;
  if (isError) return <p>Something went wrong while loading notes.</p>;

  return (
    <ul className={css.list}>
      {data?.notes.map((note: Note) => (
        <li key={note.id} className={css.listItem}>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <button
              className={css.button}
              onClick={() => mutation.mutate(note.id)}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Deleting..." : "Delete"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
