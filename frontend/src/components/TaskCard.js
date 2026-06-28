import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { StatusBadge, PriorityBadge } from "./Badge";

const formatDate = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const now = new Date();
  const isOverdue = d < now;
  const formatted = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return { formatted, isOverdue };
};

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, updateStatus } = useTasks();
  const [deleting, setDeleting] = useState(false);
  const due = task.dueDate ? formatDate(task.dueDate) : null;

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;
    setDeleting(true);
    try {
      await deleteTask(task._id);
    } finally {
      setDeleting(false);
    }
  };

  const cycleStatus = () => {
    const next = { todo: "in-progress", "in-progress": "completed", completed: "todo" };
    updateStatus(task._id, next[task.status]);
  };

  return (
    <div className={`task-card priority-${task.priority} ${task.status === "completed" ? "task-done" : ""}`}>
      <div className="task-card-header">
        <button
          className={`status-toggle status-${task.status}`}
          onClick={cycleStatus}
          title="Click to advance status"
        >
          {task.status === "completed" ? "✓" : task.status === "in-progress" ? "◑" : "○"}
        </button>
        <h3 className="task-title">{task.title}</h3>
        <div className="task-actions">
          <button className="icon-btn" onClick={() => onEdit(task)} title="Edit">✏️</button>
          <button className="icon-btn danger" onClick={handleDelete} disabled={deleting} title="Delete">
            {deleting ? "..." : "🗑️"}
          </button>
        </div>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <StatusBadge status={task.status} />
        <PriorityBadge priority={task.priority} />
        {due && (
          <span className={`due-date ${due.isOverdue && task.status !== "completed" ? "overdue" : ""}`}>
            📅 {due.formatted}
            {due.isOverdue && task.status !== "completed" && " (Overdue)"}
          </span>
        )}
      </div>

      {task.tags?.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      <div className="task-footer">
        <span className="task-date">
          Created {new Date(task.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
