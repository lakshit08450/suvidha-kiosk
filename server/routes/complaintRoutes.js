const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaintById,
} = require("../controllers/complaintController");

router.post("/", createComplaint);
router.get("/:id", getComplaintById);

module.exports = router;