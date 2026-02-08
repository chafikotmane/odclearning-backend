const Tutorial = require("../models/Tutorial");

// GET /api/tutorials
exports.getAll = async (req, res) => {
  try {
    const tutorials = await Tutorial.find().sort({ createdAt: -1 });
    res.json(tutorials);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// POST /api/tutorials
exports.create = async (req, res) => {
  try {
    const { title, description, youtubeUrl, type } = req.body;

    if (!title || !youtubeUrl) {
      return res.status(400).json({ message: "title and youtubeUrl are required" });
    }

    // basic validation for type
    const safeType = type === "playlist" ? "playlist" : "video";

    const tutorial = await Tutorial.create({
      title,
      description: description || "",
      youtubeUrl,
      type: safeType,
    });

    res.status(201).json(tutorial);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/tutorials/:id
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Tutorial.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Tutorial not found" });

    res.json({ message: "Tutorial deleted ✅", id });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
