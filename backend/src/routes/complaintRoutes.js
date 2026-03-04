import express from "express";
import {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint
} from "../controllers/complaintcontroller.js";

const router = express.Router();

// CREATE
router.post("/", createComplaint);

// READ ALL
router.get("/", getAllComplaints);

// READ BY ID
router.get("/:id", getComplaintById);

// UPDATE
router.put("/:id", updateComplaint);

// DELETE
router.delete("/:id", deleteComplaint);

export default router;