import React, { useState, useEffect } from "react";

const CATEGORIES = ["personal", "work", "ideas", "todo", "other"];

const defaultForm = {
  title: "",
  content: "",
  category: "other",
  tags: "",
  isPinned: false,
};

export default function NoteForm({ note, onSubmit, onClose, loading }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(note);

  useEffect(() => {
    if (note) {
      setForm({
        title: note.title || "",
        content: note.content || "",
        category: note.category || "other",
        tags: note.tags?.join(", ") || "",
        isPinned: note.isPinned || false,
      });
    } else {
      setForm(defaultForm);
    }
  }, [note]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    else if (form.title.length > 100) errs.title = "Max 100 characters";
    if (!form.content.trim()) errs.content = "Content is required";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);

    const payload = {
      ...form,
      tags: form.tags ? form.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    };
    await onSubmit(payload);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{isEdit ? "Edit Note" : "New Note"}</h2>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="note-form">
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="Note title..."
              value={form.title}
              onChange={handleChange}
              className={errors.title ? "input--error" : ""}
              maxLength={100}
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          {/* Content */}
          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              name="content"
              placeholder="Write your note..."
              value={form.content}
              onChange={handleChange}
              rows={6}
              className={errors.content ? "input--error" : ""}
            />
            {errors.content && <span className="form-error">{errors.content}</span>}
          </div>

          {/* Category */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>

            {/* Pin toggle */}
            <div className="form-group form-group--checkbox">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isPinned"
                  checked={form.isPinned}
                  onChange={handleChange}
                />
                <span>📌 Pin this note</span>
              </label>
            </div>
          </div>

          {/* Tags */}
          <div className="form-group">
            <label htmlFor="tags">Tags (comma separated)</label>
            <input
              id="tags"
              name="tags"
              type="text"
              placeholder="react, javascript, tips..."
              value={form.tags}
              onChange={handleChange}
            />
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <button type="button" className="btn btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? "Saving..." : isEdit ? "Update Note" : "Create Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
