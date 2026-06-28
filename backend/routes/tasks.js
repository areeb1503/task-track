const express = require("express");
const { body, param, validationResult } = require("express-validator");
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  getStats,
} = require("../controllers/taskController");

const router = express.Router();

// Reusable validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const taskValidation = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 3 }).withMessage("Title must be at least 3 characters")
    .isLength({ max: 100 }).withMessage("Title cannot exceed 100 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage("Description cannot exceed 500 characters"),
  body("status")
    .optional()
    .isIn(["todo", "in-progress", "completed"]).withMessage("Invalid status"),
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
  body("dueDate")
    .optional({ nullable: true })
    .isISO8601().withMessage("Invalid date format"),
];

const idValidation = [
  param("id").isMongoId().withMessage("Invalid task ID"),
];

// Routes
router.get("/stats", getStats);
router.get("/", getTasks);
router.get("/:id", idValidation, validate, getTask);
router.post("/", taskValidation, validate, createTask);
router.put("/:id", [...idValidation, ...taskValidation], validate, updateTask);
router.patch("/:id/status", [
  ...idValidation,
  body("status").isIn(["todo", "in-progress", "completed"]).withMessage("Invalid status"),
], validate, updateTaskStatus);
router.delete("/:id", idValidation, validate, deleteTask);

module.exports = router;
