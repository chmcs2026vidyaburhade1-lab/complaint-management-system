import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import dns from "node:dns"

dns.setServers(["1.1.1.1","8.8.8.8"])
dotenv.config();
connectDB();


const app = express();

app.use(express.json());

app.use("/api/complaints", complaintRoutes);

app.get("/", (req, res) => {
  res.send("Complaint Management System API Running");
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

import cors from "cors";
app.use(cors());