import express from "express";
import Request from "../models/Request.js";

const router = express.Router();

// Create new request
router.post("/", async (req, res) => {
  try {
    const { user, userId, equipment, quantity, reason } = req.body;
    const newReq = new Request({ user, userId, equipment, quantity, reason });
    await newReq.save();
    res.json({ msg: "Request submitted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Get all requests (store view)
router.get("/", async (req, res) => {
  const data = await Request.find().sort({ createdAt: -1 });
  res.json(data);
});

// Get requests by user (employee view)
router.get("/:userId", async (req, res) => {
  const data = await Request.find({ userId: req.params.userId });
  res.json(data);
});

// Update request status
router.put("/:id", async (req, res) => {
  const { status } = req.body;
  await Request.findByIdAndUpdate(req.params.id, { status });
  res.json({ msg: "Status updated" });
});

export default router;
