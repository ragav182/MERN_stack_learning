const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  taskId: { type: String, required: true, unique: true, trim: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, index: true },
  team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true, index: true },
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
