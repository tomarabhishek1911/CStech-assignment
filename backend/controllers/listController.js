import List from "../models/List.js";
import Agent from "../models/Agent.js";
import { parseCSV, parseExcel } from "../utils/csvParser.js";
import fs from "fs";

// @desc Upload and distribute list
// @route POST /api/lists/upload
// @access Private (Admin only)
export const uploadList = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    let data = [];
    const ext = req.file.originalname.split(".").pop();

    if (ext === "csv") {
      data = await parseCSV(req.file.path);
    } else if (ext === "xlsx" || ext === "xls") {
      data = parseExcel(req.file.path);
    } else {
      return res.status(400).json({ message: "Invalid file format" });
    }

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    // Fetch all agents
    const agents = await Agent.find();
    if (agents.length === 0) {
      return res.status(400).json({ message: "No agents found" });
    }

    // Reset agent counts before new distribution
    await Agent.updateMany({}, { $set: { count: 0 } });

    // Distribute items equally among agents
    let distributed = [];
    let agentIndex = 0;

    for (let i = 0; i < data.length; i++) {
      const agent = agents[agentIndex];
      const item = data[i];

      const newItem = await List.create({
        firstName: item.FirstName || item.firstname || item.name,
        phone: item.Phone || item.phone,
        notes: item.Notes || item.notes || "",
        assignedTo: agent._id,
      });

      distributed.push(newItem);

      // increment agent count
      await Agent.findByIdAndUpdate(agent._id, { $inc: { count: 1 } });

      // Rotate to next agent
      agentIndex = (agentIndex + 1) % agents.length;
    }

    res.json({ message: "List distributed successfully", distributed });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Get lists by agent
// @route GET /api/lists/:agentId
// @access Private (Admin only)
export const getListsByAgent = async (req, res) => {
  try {
    const items = await List.find({ assignedTo: req.params.agentId })
      .populate("assignedTo", "name email count");
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc Get all distributed lists
// @route GET /api/lists
// @access Private (Admin only)
export const getAllLists = async (req, res) => {
  try {
    const items = await List.find()
      .populate("assignedTo", "name email count");
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
