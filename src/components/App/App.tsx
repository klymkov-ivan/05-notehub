import { useState, useEffect } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import css from "./App.module.css";
import SearchBox from "../SearchBox/SearchBox";
import NoteList from "../NoteList/NoteList";
import Pagination from "../Pagination/Pagination";
import Modal from "../Modal/Modal";
import NoteForm from "../NoteForm/NoteForm";
import { fetchNotes, createNote, deleteNote } from "../../services/noteService";
import type { NoteListResponse, NewNote } from "../../types/note";

export default function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 12;
  const [isModalOpen, setModalOpen] = useState(false);
  const [debouncedQuery] = useDebounce(query, 300);

  useEffect(() => {
    setPage(1);
  }, [query]);

  const queryClient = useQueryClient();

  const { data, isLoading, isError, isFetching } = useQuery<NoteListResponse>({
    queryKey: ["notes", { page, perPage, search: debouncedQuery }],
    queryFn: () => fetchNotes({ page, perPage, search: debouncedQuery }),
    placeholderData: keepPreviousData,
  });

  const createMutation = useMutation({
    mutationFn: (payload: NewNote) => createNote(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setModalOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notes"] }),
  });

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={setQuery} />

        {totalPages > 1 && (
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        )}

        <button className={css.button} onClick={() => setModalOpen(true)}>
          Create note +
        </button>
      </header>

      {isLoading ? (
        <p>Loading…</p>
      ) : isError ? (
        <p>Something went wrong.</p>
      ) : (
        <>
          <NoteList
            notes={notes}
            onDelete={(id) => deleteMutation.mutate(id)}
            deletingId={deleteMutation.variables as string | undefined}
            isDeleting={deleteMutation.isPending}
          />

          {!notes.length && !isFetching && <p>No notes found.</p>}

          {isFetching && <div className={css.overlay}>Refreshing…</div>}
        </>
      )}

      {isModalOpen && (
        <Modal onClose={() => setModalOpen(false)}>
          <NoteForm
            onSubmit={(payload) => createMutation.mutate(payload)}
            isSubmitting={createMutation.isPending}
            onCancel={() => setModalOpen(false)}
          />
        </Modal>
      )}
    </div>
  );
}
