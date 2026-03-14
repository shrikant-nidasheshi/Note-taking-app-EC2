import React from "react";
import { Toaster } from "react-hot-toast";
import { NotesProvider } from "./context/NotesContext";
import Home from "./pages/Home";
import "./styles.css";

export default function App() {
  return (
    <NotesProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { background: "#1e293b", color: "#f1f5f9", borderRadius: "10px" },
        }}
      />
      <Home />
    </NotesProvider>
  );
}
