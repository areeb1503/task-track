import React, { useEffect } from "react";
import { useTasks } from "../context/TaskContext";

const StatCard = ({ label, value, colorClass, icon }) => (
  <div className={`stat-card ${colorClass}`}>
    <div className="stat-icon">{icon}</div>
    <div className="stat-info">
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  </div>
);

const StatsBar = () => {
  const { stats, fetchStats } = useTasks();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (!stats) return null;

  return (
    <div className="stats-bar">
      <StatCard label="Total" value={stats.status.total} colorClass="stat-total" icon="📋" />
      <StatCard label="To Do" value={stats.status.todo} colorClass="stat-todo" icon="⏳" />
      <StatCard label="In Progress" value={stats.status["in-progress"]} colorClass="stat-progress" icon="🔄" />
      <StatCard label="Completed" value={stats.status.completed} colorClass="stat-done" icon="✅" />
      <StatCard label="High Priority" value={stats.priority.high} colorClass="stat-high" icon="🔥" />
    </div>
  );
};

export default StatsBar;
