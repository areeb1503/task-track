import React, { useState } from "react";
import { Toaster } from "react-hot-toast";
import { TaskProvider } from "./context/TaskContext";
import StatsBar from "./components/StatsBar";
import Toolbar from "./components/Toolbar";
import TaskList from "./components/TaskList";
import TaskModal from "./components/TaskModal";
import "./App.css";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingTask(null);
  };

  return (
    <TaskProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { borderRadius: "8px", fontSize: "14px" },
        }}
      />

      <div className="app">
        <header className="app-header">
          <div className="header-inner">
            <div className="logo">
              <span className="logo-icon">✦</span>
              <span className="logo-text">TaskFlow</span>
            </div>
            <p className="header-subtitle">Keep your work organized</p>
          </div>
        </header>

        <main className="app-main">
          <StatsBar />
          <Toolbar onNewTask={openCreate} />
          <TaskList onEdit={openEdit} />
        </main>
      </div>

      {modalOpen && <TaskModal task={editingTask} onClose={closeModal} />}
    </TaskProvider>
  );
}

export default App;
