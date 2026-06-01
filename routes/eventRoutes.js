const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
  createEvent,
  getEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/eventController");

const router = express.Router();

router.post("/", protect, createEvent);

router.get("/", protect, getEvents);

router.get("/:id", protect, getSingleEvent);

router.put("/:id", protect, updateEvent);

router.delete("/:id", protect, deleteEvent);

module.exports = router;