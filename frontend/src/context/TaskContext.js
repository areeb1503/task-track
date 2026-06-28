import React, { createContext, useContext, useReducer, useCallback } from "react";
import { taskService } from "../utils/api";
import toast from "react-hot-toast";

const TaskContext = createContext();

const initialState = {
  tasks: [],
  stats: null,
  loading: false,
  error: null,
  filters: { status: "all", priority: "all", sort: "-createdAt", search: "" },
  pagination: { total: 0, page: 1, limit: 20, pages: 1 },
};

const taskReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "SET_TASKS":
      return { ...state, tasks: action.payload.data, pagination: action.payload.pagination, loading: false };
    case "SET_STATS":
      return { ...state, stats: action.payload };
    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t._id === action.payload._id ? action.payload : t)),
      };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t._id !== action.payload) };
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    default:
      return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = useCallback(async (overrideFilters = {}) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const params = { ...state.filters, ...overrideFilters };
      // Remove "all" values so backend ignores them
      Object.keys(params).forEach((k) => params[k] === "all" && delete params[k]);
      if (!params.search) delete params.search;
      const res = await taskService.getAll(params);
      dispatch({ type: "SET_TASKS", payload: res });
    } catch (err) {
      dispatch({ type: "SET_ERROR", payload: err.message });
      toast.error(err.message);
    }
  }, [state.filters]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await taskService.getStats();
      dispatch({ type: "SET_STATS", payload: res.data });
    } catch (_) {}
  }, []);

  const createTask = async (data) => {
    const res = await taskService.create(data);
    dispatch({ type: "ADD_TASK", payload: res.data });
    fetchStats();
    toast.success("Task created!");
    return res.data;
  };

  const updateTask = async (id, data) => {
    const res = await taskService.update(id, data);
    dispatch({ type: "UPDATE_TASK", payload: res.data });
    fetchStats();
    toast.success("Task updated!");
    return res.data;
  };

  const updateStatus = async (id, status) => {
    const res = await taskService.updateStatus(id, status);
    dispatch({ type: "UPDATE_TASK", payload: res.data });
    fetchStats();
    toast.success(`Moved to ${status}`);
  };

  const deleteTask = async (id) => {
    await taskService.delete(id);
    dispatch({ type: "DELETE_TASK", payload: id });
    fetchStats();
    toast.success("Task deleted");
  };

  const setFilters = (filters) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  };

  return (
    <TaskContext.Provider
      value={{ ...state, fetchTasks, fetchStats, createTask, updateTask, updateStatus, deleteTask, setFilters }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within TaskProvider");
  return ctx;
};
