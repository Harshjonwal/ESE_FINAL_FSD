import express from "express";

import {
  addComplaint,
  getComplaints,
  updateComplaintStatus,
  searchComplaintByLocation,
} from "../controllers/complaintController.js";

const router = express.Router();

router.post("/", addComplaint);

router.get("/search/location", searchComplaintByLocation);

router.get("/", getComplaints);

router.put("/:id", updateComplaintStatus);

export default router;