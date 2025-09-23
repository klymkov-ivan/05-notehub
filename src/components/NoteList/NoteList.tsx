// src/components/NoteList/NoteList.tsx
import css from "./NoteList.module.css";
import type { Note } from "../../types/note";

interface Props {
  notes: Note[];
  onDelete: (id: string) => void;
  isDeleting: boolean;
  deletingId?: string;
}

export default function NoteList({
  notes,
  onDelete,
  isDeleting,
  deletingId,
}: Props) {
  return (
    <ul className={css.list}>
      {notes.map((note) => (
        <li key={note.id} className={css.listItem}>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={css.footer}>
            <span className={css.tag}>{note.tag}</span>
            <button
              className={css.button}
              onClick={() => onDelete(note.id)}
              disabled={isDeleting && deletingId === note.id}
            >
              {isDeleting && deletingId === note.id ? "Deleting…" : "Delete"}
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
