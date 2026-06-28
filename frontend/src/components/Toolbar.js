import React, { useState, useEffect } from "react";
import { useTasks } from "../context/TaskContext";
import { useDebounce } from "../hooks/useDebounce";

const Toolbar = ({ onNewTask }) => {
  const { filters, setFilters, fetchTasks } = useTasks();
  const [searchInput, setSearchInput] = useState(filters.search);
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    setFilters({ search: debouncedSearch });
  }, [debouncedSearch]); // eslint-disable-line

  const handleFilter = (key, value) => {
    setFilters({ [key]: value });
  };

  return (
    <div className="toolbar">
      <div className="toolbar-search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="search-input"
        />
        {searchInput && (
          <button className="clear-search" onClick={() => setSearchInput("")}>✕</button>
        )}
      </div>

      <div className="toolbar-filters">
        <select
          value={filters.status}
          onChange={(e) => handleFilter("status", e.target.value)}
          className="filter-select"
        >
          <option value="all">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) => handleFilter("priority", e.target.value)}
          className="filter-select"
        >
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          value={filters.sort}
          onChange={(e) => handleFilter("sort", e.target.value)}
          className="filter-select"
        >
          <option value="-createdAt">Newest First</option>
          <option value="createdAt">Oldest First</option>
          <option value="-priority">Priority (High→Low)</option>
          <option value="dueDate">Due Date</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      <button className="btn btn-primary" onClick={onNewTask}>
        + New Task
      </button>
    </div>
  );
};

export default Toolbar;
