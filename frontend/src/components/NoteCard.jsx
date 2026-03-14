import React from "react";
import { formatDistanceToNow } from "date-fns";

const CATEGORY_COLORS = {
  personal: "#a78bfa",
  work: "#60a5fa",
  ideas: "#fbbf24",
  todo: "#34d399",
  other: "#94a3b8",
};

export default function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
  const timeAgo = formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true });
  const categoryColor = CATEGORY_COLORS[note.category] || CATEGORY_COLORS.other;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Delete this note?")) onDelete(note._id);
  };

  const handlePin = (e) => {
    e.stopPropagation();
    onTogglePin(note._id);
  };

  return (
    <div className="note-card" style={{ borderTop: `3px solid ${categoryColor}` }} onClick={() => onEdit(note)}>
      {/* Header */}
      <div className="note-card__header">
        <span className="note-card__category" style={{ color: categoryColor }}>
          {note.category}
        </span>
        <div className="note-card__actions">
          <button
            className={`btn-icon ${note.isPinned ? "pinned" : ""}`}
            onClick={handlePin}
            title={note.isPinned ? "Unpin" : "Pin"}
          >
            📌
          </button>
          <button className="btn-icon btn-icon--danger" onClick={handleDelete} title="Delete">
            🗑️
          </button>
        </div>
      </div>

      {/* Title */}
      <h3 className="note-card__title">{note.title}</h3>

      {/* Content preview */}
      <p className="note-card__content">
        {note.content.length > 120 ? note.content.slice(0, 120) + "..." : note.content}
      </p>

      {/* Tags */}
      {note.tags?.length > 0 && (
        <div className="note-card__tags">
          {note.tags.slice(0, 3).map((tag, i) => (
            <span key={i} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="note-card__footer">
        <span className="note-card__time">{timeAgo}</span>
        {note.isPinned && <span className="badge-pinned">Pinned</span>}
      </div>
    </div>
  );
}
