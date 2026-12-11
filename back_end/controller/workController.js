const { randomUUID } = require("crypto");
const mongoose = require("mongoose");
const Project = require("../models/project");
const Team = require("../models/team");
const Task = require("../models/task");
const User = require("../models/user");

const makeId = (prefix) => `${prefix}-${randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase()}`;
const badRequest = (res, message) => res.status(400).json({ success: false, message });
const notFound = (res, message) => res.status(404).json({ success: false, message });
const validId = (id) => mongoose.isValidObjectId(id);
const validText = (value) => typeof value === "string" && value.trim().length > 0;

async function ownedProject(owner, id) {
  if (!validId(id)) return null;
  return Project.findOne({ _id: id, owner });
}

async function ownedTeam(owner, id) {
  if (!validId(id)) return null;
  return Team.findOne({ _id: id, owner });
}

async function findUnregisteredMembers(members) {
  const requestedNames = [...new Set(members.map((member) => member.name.trim()))];
  const users = await User.find({ name: { $in: requestedNames } }).collation({ locale: "en", strength: 2 }).select("name");
  const registeredNames = new Set(users.map((user) => user.name.trim().toLocaleLowerCase()));
  return [...new Set(members.map((member) => member.name.trim()).filter((name) => !registeredNames.has(name.toLocaleLowerCase())))];
}

const listProjects = async (req, res, next) => {
  try {
    const data = await Project.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

const createProject = async (req, res, next) => {
  try {
    const { name, clientName, clientId, category } = req.body;
    if (![name, clientName, clientId, category].every(validText)) return badRequest(res, "Project name, client name, client ID, and category are required");
    const data = await Project.create({ projectId: makeId("PRJ"), owner: req.user.id, name, clientName, clientId, category });
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

const updateProject = async (req, res, next) => {
  try {
    const { name, clientName, clientId, category } = req.body;
    if (![name, clientName, clientId, category].every(validText)) return badRequest(res, "Project name, client name, client ID, and category are required");
    if (!validId(req.params.id)) return notFound(res, "Project not found");
    const data = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { name: name.trim(), clientName: clientName.trim(), clientId: clientId.trim(), category: category.trim() },
      { new: true, runValidators: true }
    );
    if (!data) return notFound(res, "Project not found");
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

const deleteProject = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return notFound(res, "Project not found");
    const data = await Project.findOne({ _id: req.params.id, owner: req.user.id });
    if (!data) return notFound(res, "Project not found");
    const teams = await Team.find({ owner: req.user.id, project: data._id }).select("_id");
    await Task.deleteMany({ owner: req.user.id, project: data._id });
    await Team.deleteMany({ owner: req.user.id, project: data._id });
    await Project.deleteOne({ _id: data._id, owner: req.user.id });
    res.json({ success: true, message: "Project and its teams and tasks deleted", deletedTeamCount: teams.length });
  } catch (error) { next(error); }
};

const listTeams = async (req, res, next) => {
  try {
    const data = await Team.find({ owner: req.user.id }).populate("project", "projectId name").sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

const createTeam = async (req, res, next) => {
  try {
    const { name, project, members } = req.body;
    if (!validText(name) || !Array.isArray(members) || members.length === 0 || members.some((m) => !validText(m.name) || !validText(m.designation))) {
      return badRequest(res, "Team name, project, and at least one member with a designation are required");
    }
    const unregistered = await findUnregisteredMembers(members);
    if (unregistered.length) return badRequest(res, `Team member(s) must be registered users: ${unregistered.join(", ")}`);
    if (!await ownedProject(req.user.id, project)) return badRequest(res, "Select a project you own");
    const data = await Team.create({ teamId: makeId("TEAM"), owner: req.user.id, name, project, members });
    await data.populate("project", "projectId name");
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

const updateTeam = async (req, res, next) => {
  try {
    const { name, project, members } = req.body;
    if (!validText(name) || !Array.isArray(members) || members.length === 0 || members.some((m) => !validText(m.name) || !validText(m.designation))) {
      return badRequest(res, "Team name, project, and at least one member with a designation are required");
    }
    const unregistered = await findUnregisteredMembers(members);
    if (unregistered.length) return badRequest(res, `Team member(s) must be registered users: ${unregistered.join(", ")}`);
    if (!await ownedProject(req.user.id, project)) return badRequest(res, "Select a project you own");
    if (!validId(req.params.id)) return notFound(res, "Team not found");
    const currentTeam = await Team.findOne({ _id: req.params.id, owner: req.user.id });
    if (!currentTeam) return notFound(res, "Team not found");
    if (String(currentTeam.project) !== String(project) && await Task.exists({ owner: req.user.id, team: currentTeam._id })) {
      return res.status(409).json({ success: false, message: "Move or delete this team's tasks before assigning it to a different project" });
    }
    const data = await Team.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { name: name.trim(), project, members },
      { new: true, runValidators: true }
    ).populate("project", "projectId name");
    if (!data) return notFound(res, "Team not found");
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

const deleteTeam = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return notFound(res, "Team not found");
    const data = await Team.findOne({ _id: req.params.id, owner: req.user.id });
    if (!data) return notFound(res, "Team not found");
    await Task.deleteMany({ owner: req.user.id, team: data._id });
    await Team.deleteOne({ _id: data._id, owner: req.user.id });
    res.json({ success: true, message: "Team and its tasks deleted" });
  } catch (error) { next(error); }
};

const listTasks = async (req, res, next) => {
  try {
    const data = await Task.find({ owner: req.user.id })
      .populate("project", "projectId name")
      .populate("team", "teamId name members")
      .sort({ createdAt: -1 });
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

const createTask = async (req, res, next) => {
  try {
    const { category, name, description, project, team } = req.body;
    if (![category, name, description].every(validText)) return badRequest(res, "Task category, name, and description are required");
    const selectedProject = await ownedProject(req.user.id, project);
    const selectedTeam = await ownedTeam(req.user.id, team);
    if (!selectedProject || !selectedTeam) return badRequest(res, "Select a valid project and team you own");
    if (String(selectedTeam.project) !== String(selectedProject._id)) return badRequest(res, "The selected team does not belong to the selected project");
    const data = await Task.create({ taskId: makeId("TSK"), owner: req.user.id, category, name, description, project, team });
    await data.populate([{ path: "project", select: "projectId name" }, { path: "team", select: "teamId name members" }]);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

const updateTask = async (req, res, next) => {
  try {
    const { category, name, description, project, team } = req.body;
    if (![category, name, description].every(validText)) return badRequest(res, "Task category, name, and description are required");
    const selectedProject = await ownedProject(req.user.id, project);
    const selectedTeam = await ownedTeam(req.user.id, team);
    if (!selectedProject || !selectedTeam) return badRequest(res, "Select a valid project and team you own");
    if (String(selectedTeam.project) !== String(selectedProject._id)) return badRequest(res, "The selected team does not belong to the selected project");
    if (!validId(req.params.id)) return notFound(res, "Task not found");
    const data = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { category: category.trim(), name: name.trim(), description: description.trim(), project, team },
      { new: true, runValidators: true }
    ).populate([{ path: "project", select: "projectId name" }, { path: "team", select: "teamId name members" }]);
    if (!data) return notFound(res, "Task not found");
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

const deleteTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return notFound(res, "Task not found");
    const data = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
    if (!data) return notFound(res, "Task not found");
    res.json({ success: true, message: "Task deleted" });
  } catch (error) { next(error); }
};

module.exports = { listProjects, createProject, updateProject, deleteProject, listTeams, createTeam, updateTeam, deleteTeam, listTasks, createTask, updateTask, deleteTask };
