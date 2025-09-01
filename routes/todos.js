import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

// Liste (?status=all|open|done & ?sort=-createdAt|createdAt|dueDate|-dueDate)
router.get("/", async (req, res, next) => {
  try {
    const { status = "all", sort = "-createdAt" } = req.query;
    const q =
      status === "open"
        ? { done: false }
        : status === "done"
        ? { done: true }
        : {};
    const items = await Todo.find(q).sort(sort);
    res.json(items);
  } catch (e) {
    next(e);
  }
});

// Einzelnes Todo
router.get("/:id", async (req, res, next) => {
  try {
    const item = await Todo.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Nicht gefunden" });
    res.json(item);
  } catch (e) {
    next(e);
  }
});

// Neu anlegen
router.post("/", async (req, res, next) => {
  try {
    const { title, dueDate } = req.body;
    if (!title || !title.trim())
      return res.status(400).json({ error: "Titel erforderlich" });
    const todo = await Todo.create({ title: title.trim(), dueDate });
    res.status(201).json(todo);
  } catch (e) {
    next(e);
  }
});

// Teil-Update
router.patch("/:id", async (req, res, next) => {
  try {
    const update = {};
    if (typeof req.body.title === "string")
      update.title = req.body.title.trim();
    if (typeof req.body.done === "boolean") update.done = req.body.done;
    if (typeof req.body.dueDate !== "undefined")
      update.dueDate = req.body.dueDate || null;

    const todo = await Todo.findByIdAndUpdate(req.params.id, update, {
      new: true,
    });
    if (!todo) return res.status(404).json({ error: "Nicht gefunden" });
    res.json(todo);
  } catch (e) {
    next(e);
  }
});

// Löschen
router.delete("/:id", async (req, res, next) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Nicht gefunden" });
    res.json({ deleted: true });
  } catch (e) {
    next(e);
  }
});

export default router;
