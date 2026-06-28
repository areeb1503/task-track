import React from "react";

const STATUS_STYLES = {
  todo: "badge-todo",
  "in-progress": "badge-progress",
  completed: "badge-done",
};

const PRIORITY_STYLES = {
  low: "badge-low",
  medium: "badge-medium",
  high: "badge-high",
};

const LABELS = {
  todo: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const StatusBadge = ({ status }) => (
  <span className={`badge ${STATUS_STYLES[status] || ""}`}>{LABELS[status] || status}</span>
);

export const PriorityBadge = ({ priority }) => (
  <span className={`badge ${PRIORITY_STYLES[priority] || ""}`}>{LABELS[priority] || priority}</span>
);
