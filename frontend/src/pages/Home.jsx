import React, { useEffect, useState, useCallback } from "react";
import { useNotes } from "../context/NotesContext";
import { useDebounce } from "../hooks/useDebounce";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";

export default function Home() {
  const { notes, loading, error, pagination, fetchNotes, createNote, updateNote, deleteNote, togglePin } = useNotes();
  const [showForm, setShowForm] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "", isPinned: "" });
  const debouncedSearch = useDebounce(filters.search, 400);

  // Fetch notes when filters change
  useEffect(() => {
    const params = {};
    if (debouncedSearch) params.search = debouncedSearch;
    if (filters.category) params.category = filters.category;
    if (filters.isPinned !== "") params.isPinned = filters.isPinned;
    fetchNotes(params);
  }, [debouncedSearch, filters.category, filters.isPinned, fetchNotes]);

  const handleSearch = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const handleOpenCreate = () => {
    setEditNote(null);
    setShowForm(true);
  };

  const handleOpenEdit = (note) => {
    setEditNote(note);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditNote(null);
  };

  const handleSubmit = async (data) => {
    let result;
    if (editNote) {
      result = await updateNote(editNote._id, data);
    } else {
      result = await createNote(data);
    }
    if (result?.success) handleCloseForm();
  };

  // Separate pinned and unpinned
  const pinnedNotes = notes.filter((n) => n.isPinned);
  const unpinnedNotes = notes.filter((n) => !n.isPinned);

  return (
    <div className="app">
      <Header totalNotes={pagination.total} onNewNote={handleOpenCreate} />

      <main className="main">
        <SearchBar onSearch={handleSearch} />

        {error && <div className="alert alert--error">⚠️ {error}</div>}

        {loading ? (
          <div className="loader-wrap">
            <div className="loader" />
            <p>Loading notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state__icon">🗒️</span>
            <h3>No notes yet</h3>
            <p>Click "New Note" to create your first note!</p>
            <button className="btn btn--primary" onClick={handleOpenCreate}>
              + Create Note
            </button>
          </div>
        ) : (
          <>
            {pinnedNotes.length > 0 && (
              <section className="notes-section">
                <h2 className="notes-section__title">📌 Pinned</h2>
                <div className="notes-grid">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note._id}
                      note={note}
                      onEdit={handleOpenEdit}
                      onDelete={deleteNote}
                      onTogglePin={togglePin}
                    />
                  ))}
                </div>
              </section>
            )}

            {unpinnedNotes.length > 0 && (
              <section className="notes-section">
                {pinnedNotes.length > 0 && <h2 className="notes-section__title">All Notes</h2>}
                <div className="notes-grid">
                  {unpinnedNotes.map((note) => (
                    <NoteCard
                      key={note._id}
                      note={note}
                      onEdit={handleOpenEdit}
                      onDelete={deleteNote}
                      onTogglePin={togglePin}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      {showForm && (
        <NoteForm
          note={editNote}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          loading={loading}
        />
      )}
    </div>
  );
}
