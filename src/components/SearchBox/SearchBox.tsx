import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import css from "./SearchBox.module.css";
import { fetchSearchNotes } from "../../services/noteService";
import type { NoteListResponse, Note } from "../../types/note";

export default function SearchBox() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isFetching } = useQuery<NoteListResponse>({
    queryKey: ["notes", searchQuery],
    queryFn: () => fetchSearchNotes(searchQuery),
    placeholderData: keepPreviousData,
  });

  const updateSearchQuery = useDebouncedCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value),
    300
  );

  return (
    <>
      <input
        className={css.input}
        type="text"
        value={searchQuery}
        onChange={updateSearchQuery}
        placeholder="Search posts"
      />
      {isFetching && <div>Loading posts...</div>}
      {data?.notes && (
        <ul>
          {data.notes.map((note: Note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      )}
    </>
  );
}
