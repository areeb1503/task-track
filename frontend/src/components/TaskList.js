import React, { useEffect } from "react";
import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";

const Skeleton = () => (
  <div className="task-card skeleton">
    <div className="skel-line skel-title" />
    <div className="skel-line skel-body" />
    <div className="skel-line skel-short" />
  </div>
);

const TaskList = ({ onEdit }) => {
  const { tasks, loading, error, filters, fetchTasks } = useTasks();

  useEffect(() => {
    fetchTasks();
  }, [filters, fetchTasks]);

  if (loading) {
    return (
      <div className="task-grid">
        {[1, 2, 3, 4, 5, 6].map((i) => <Skeleton key={i} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="empty-state error-state">
        <span className="empty-icon">⚠️</span>
        <h3>Failed to load tasks</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={fetchTasks}>Try Again</button>
      </div>
    );
  }

  if (tasks.length === 0) {
    const hasFilters = filters.status !== "all" || filters.priority !== "all" || filters.search;
    return (
      <div className="empty-state">
        <span className="empty-icon">{hasFilters ? "🔍" : "📝"}</span>
        <h3>{hasFilters ? "No matching tasks" : "No tasks yet"}</h3>
        <p>
          {hasFilters
            ? "Try adjusting your filters or search query."
            : "Create your first task to get started."}
        </p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default TaskList;
