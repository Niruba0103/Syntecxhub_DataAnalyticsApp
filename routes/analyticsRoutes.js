const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Note = require("../models/Note");

/*
-----------------------------------------
TEST ENDPOINT
Check if data exists in database
-----------------------------------------
GET /api/analytics/check
*/
router.get("/check", async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/*
-----------------------------------------
ANALYTICS 1
Notes count per category
-----------------------------------------
GET /api/analytics/notes-by-category
*/
router.get("/notes-by-category", async (req, res) => {
  try {
    const data = await Note.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          count: 1
        }
      }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/*
-----------------------------------------
ANALYTICS 2
Posts per month
-----------------------------------------
GET /api/analytics/posts-per-month
*/
router.get("/posts-per-month", async (req, res) => {
  try {
    const data = await Note.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          totalPosts: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          year: "$_id.year",
          month: "$_id.month",
          totalPosts: 1
        }
      },
      {
        $sort: { year: 1, month: 1 }
      }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/*
-----------------------------------------
ANALYTICS 3
User + Date range filter
-----------------------------------------
GET /api/analytics/user-summary
?userId=xxxx&start=yyyy-mm-dd&end=yyyy-mm-dd
*/
router.get("/user-summary", async (req, res) => {
  try {
    const { userId, start, end } = req.query;

    // Validate userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        error: "Invalid userId. Must be a 24-character hex string."
      });
    }

    const data = await Note.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId),
          createdAt: {
            $gte: new Date(start),
            $lte: new Date(end)
          }
        }
      },
      {
        $group: {
          _id: "$category",
          totalNotes: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          totalNotes: 1
        }
      }
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

