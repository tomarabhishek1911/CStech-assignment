import Agent from "../models/Agent.js";

// @desc    Add a new agent
// @route   POST /api/agents
// @access  Private (Admin only)
export const addAgent = async (req, res) => {
  const { name, email, mobile, password } = req.body;

  try {
    const exists = await Agent.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Agent already exists" });
    }

    const agent = await Agent.create({ name, email, mobile, password });

    res.status(201).json({
      _id: agent._id,
      name: agent.name,
      email: agent.email,
      mobile: agent.mobile,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all agents
// @route   GET /api/agents
// @access  Private (Admin only)
export const getAgents = async (req, res) => {
  try {
    const agents = await Agent.find().select("-password");
    res.json(agents);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete an agent
// @route   DELETE /api/agents/:id
// @access  Private (Admin only)
export const deleteAgent = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);
    if (!agent) {
      return res.status(404).json({ message: "Agent not found" });
    }

    await agent.deleteOne();
    res.json({ message: "Agent removed" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
