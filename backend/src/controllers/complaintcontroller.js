import Complaint from "../models/complaint.js";

// Create Complaint
export const createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create(req.body);
    res.status(201).json({
      message: "Complaint Registered Successfully",
      data: complaint
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get All Complaints
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Complaint
export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: "Complaint Not Found" });
    }

    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Complaint
export const updateComplaint = async (req, res) => {
  try {
    const updated = await Complaint.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Complaint Updated Successfully",
      data: updated
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete Complaint
export const deleteComplaint = async (req, res) => {
  try {
    await Complaint.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Complaint Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
