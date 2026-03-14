import React from "react";

export default function Header({ totalNotes, onNewNote }) {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo">📝</span>
        <div>
          <h1 className="header__title">NoteVault</h1>
          <p className="header__subtitle">{totalNotes} note{totalNotes !== 1 ? "s" : ""} saved</p>
        </div>
      </div>
      <button className="btn btn--primary btn--lg" onClick={onNewNote}>
        + New Note
      </button>
    </header>
  );
}
