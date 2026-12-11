const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  designation: { type: String, required: true, trim: true, maxlength: 100 },
});

const teamSchema = new mongoose.Schema({
  teamId: { type: String, required: true, unique: true, trim: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, index: true },
  members: { type: [memberSchema], required: true, validate: [(members) => members.length > 0, "Add at least one team member"] },
}, { timestamps: true });

module.exports = mongoose.model("Team", teamSchema);
