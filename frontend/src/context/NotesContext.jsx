import React, { createContext, useContext, useReducer, useCallback } from "react";
import { notesAPI } from "../services/api";
import toast from "react-hot-toast";

const NotesContext = createContext();

const initialState = {
  notes: [],
  loading: false,
  error: null,
  pagination: { total: 0, page: 1, pages: 1 },
  filters: { search: "", category: "", isPinned: "" },
};

function notesReducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "SET_NOTES":
      return { ...state, notes: action.payload.data, pagination: action.payload.pagination, loading: false };
    case "ADD_NOTE":
      return { ...state, notes: [action.payload, ...state.notes], loading: false };
    case "UPDATE_NOTE":
      return {
        ...state,
        notes: state.notes.map((n) => (n._id === action.payload._id ? action.payload : n)),
        loading: false,
      };
    case "DELETE_NOTE":
      return { ...state, notes: state.notes.filter((n) => n._id !== action.payload), loading: false };
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    default:
      return state;
  }
}

export function NotesProvider({ children }) {
  const [state, dispatch] = useReducer(notesReducer, initialState);

  const fetchNotes = useCallback(async (params = {}) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await notesAPI.getAll(params);
      dispatch({ type: "SET_NOTES", payload: res.data });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.response?.data?.message || "Failed to fetch notes" });
    }
  }, []);

  const createNote = useCallback(async (data) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await notesAPI.create(data);
      dispatch({ type: "ADD_NOTE", payload: res.data.data });
      toast.success("Note created!");
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to create note";
      toast.error(message);
      dispatch({ type: "SET_LOADING", payload: false });
      return { success: false, message };
    }
  }, []);

  const updateNote = useCallback(async (id, data) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const res = await notesAPI.update(id, data);
      dispatch({ type: "UPDATE_NOTE", payload: res.data.data });
      toast.success("Note updated!");
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || "Failed to update note";
      toast.error(message);
      dispatch({ type: "SET_LOADING", payload: false });
      return { success: false, message };
    }
  }, []);

  const togglePin = useCallback(async (id) => {
    try {
      const res = await notesAPI.togglePin(id);
      dispatch({ type: "UPDATE_NOTE", payload: res.data.data });
    } catch (err) {
      toast.error("Failed to toggle pin");
    }
  }, []);

  const deleteNote = useCallback(async (id) => {
    try {
      await notesAPI.delete(id);
      dispatch({ type: "DELETE_NOTE", payload: id });
      toast.success("Note deleted!");
    } catch (err) {
      toast.error("Failed to delete note");
    }
  }, []);

  const setFilters = useCallback((filters) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  return (
    <NotesContext.Provider value={{ ...state, fetchNotes, createNote, updateNote, togglePin, deleteNote, setFilters }}>
      {children}
    </NotesContext.Provider>
  );
}

export const useNotes = () => {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used inside NotesProvider");
  return ctx;
};
