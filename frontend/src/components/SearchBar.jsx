import React, { useState } from "react";

const CATEGORIES = ["", "personal", "work", "ideas", "todo", "other"];

export default function SearchBar({ onSearch }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [isPinned, setIsPinned] = useState("");

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearch(val);
    onSearch({ search: val, category, isPinned });
  };

  const handleCategory = (e) => {
    const val = e.target.value;
    setCategory(val);
    onSearch({ search, category: val, isPinned });
  };

  const handlePinned = (e) => {
    const val = e.target.value;
    setIsPinned(val);
    onSearch({ search, category, isPinned: val });
  };

  const handleReset = () => {
    setSearch("");
    setCategory("");
    setIsPinned("");
    onSearch({ search: "", category: "", isPinned: "" });
  };

  return (
    <div className="search-bar">
      <div className="search-bar__input-wrap">
        <span className="search-bar__icon">🔍</span>
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={handleSearch}
          className="search-bar__input"
        />
      </div>

      <select value={category} onChange={handleCategory} className="search-bar__select">
        <option value="">All Categories</option>
        {CATEGORIES.filter(Boolean).map((c) => (
          <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
        ))}
      </select>

      <select value={isPinned} onChange={handlePinned} className="search-bar__select">
        <option value="">All Notes</option>
        <option value="true">Pinned Only</option>
        <option value="false">Unpinned Only</option>
      </select>

      {(search || category || isPinned) && (
        <button className="btn btn--ghost" onClick={handleReset}>Clear</button>
      )}
    </div>
  );
}
