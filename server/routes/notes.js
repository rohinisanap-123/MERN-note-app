

import express from "express";
import jwt from "jsonwebtoken";
import Note from "../models/Note.js";

const router = express.Router();
const JWT_SECRET = "mySecretKey";

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// Get all notes
router.get("/", verifyToken, async (req, res) => {
  const notes = await Note.find({ userId: req.user.userId });
  res.json(notes);
});

// Add note
router.post("/", verifyToken, async (req, res) => {
  const note = new Note({
    title: req.body.title,
    content: req.body.content,
    userId: req.user.userId,
  });
  await note.save();
  res.json({ message: "Note added", note });
});

// Update note
router.put("/:id", verifyToken, async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: "Note updated", note });
});

// Delete note
router.delete("/:id", verifyToken, async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Note deleted" });
});

export default router;
