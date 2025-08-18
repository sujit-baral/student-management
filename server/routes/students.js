const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const auth = require("../middleware/auth");

// ============================
// CREATE Student
// ============================
router.post("/", auth, async (req, res) => {
  try {
    const body = { ...req.body, createdBy: req.user.id };
    const student = await Student.create(body);
    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ============================
// LIST Students (Search + Pagination)
// ============================
router.get("/", auth, async (req, res) => {
  const { q = "", page = 1, limit = 20 } = req.query;

  try {
    // ✅ Use regex for partial search (case-insensitive)
    const filter = q
      ? { name: { $regex: q, $options: "i" } }
      : {};

    const students = await Student.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Student.countDocuments(filter);

    res.json({ success: true, data: students, total });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================
// COUNT All Students
// ============================
router.get("/count", async (req, res) => {
  try {
    const total = await Student.countDocuments();
    res.json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching student count" });
  }
});

// ============================
// COUNT New Admissions (last 7 days)
// ============================
router.get("/new", async (req, res) => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const count = await Student.countDocuments({
      createdAt: { $gte: oneWeekAgo },
    });

    res.json({ success: true, newAdmissions: count });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching new admissions" });
  }
});

// ============================
// GET One Student by ID
// ============================
router.get("/:id", auth, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================
// UPDATE Student
// ============================
router.put("/:id", auth, async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// ============================
// DELETE Student
// ============================
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Student not found" });

    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
