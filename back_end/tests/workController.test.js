const test = require("node:test");
const assert = require("node:assert/strict");
const mongoose = require("mongoose");
const Project = require("../models/project");
const Team = require("../models/team");
const Task = require("../models/task");
const controller = require("../controller/workController");

const owner = new mongoose.Types.ObjectId().toString();
const projectId = new mongoose.Types.ObjectId().toString();
const teamId = new mongoose.Types.ObjectId().toString();
const taskId = new mongoose.Types.ObjectId().toString();

function responseHarness() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

function replaceMethod(model, name, implementation) {
  const original = model[name];
  model[name] = implementation;
  return () => { model[name] = original; };
}

test("creates a project with a generated ID and the authenticated owner", async () => {
  let created;
  const restore = replaceMethod(Project, "create", async (data) => { created = data; return data; });
  try {
    const res = responseHarness();
    await controller.createProject({ user: { id: owner }, body: { name: "Portal", clientName: "Acme", clientId: "AC-1", category: "Web" } }, res, assert.fail);
    assert.equal(res.statusCode, 201);
    assert.match(created.projectId, /^PRJ-[A-F0-9]{10}$/);
    assert.equal(created.owner, owner);
    assert.equal(created.name, "Portal");
  } finally { restore(); }
});

test("creates a team with multiple designated members under an owned project", async () => {
  const restores = [
    replaceMethod(Project, "findOne", async () => ({ _id: projectId })),
    replaceMethod(Team, "create", async (data) => ({ ...data, populate: async () => undefined })),
  ];
  try {
    const members = [{ name: "Mina", designation: "Designer" }, { name: "Lee", designation: "Engineer" }];
    const res = responseHarness();
    await controller.createTeam({ user: { id: owner }, body: { name: "Core", project: projectId, members } }, res, assert.fail);
    assert.equal(res.statusCode, 201);
    assert.equal(res.body.data.members.length, 2);
    assert.deepEqual(res.body.data.members, members);
    assert.equal(res.body.data.project, projectId);
  } finally { restores.reverse().forEach((restore) => restore()); }
});

test("creates a task only when its team belongs to its selected project", async () => {
  let created;
  const restores = [
    replaceMethod(Project, "findOne", async () => ({ _id: projectId })),
    replaceMethod(Team, "findOne", async () => ({ _id: teamId, project: projectId })),
    replaceMethod(Task, "create", async (data) => { created = data; return { ...data, populate: async () => undefined }; }),
  ];
  try {
    const res = responseHarness();
    await controller.createTask({ user: { id: owner }, body: { category: "Design", name: "Mockups", description: "Create screens", project: projectId, team: teamId } }, res, assert.fail);
    assert.equal(res.statusCode, 201);
    assert.match(created.taskId, /^TSK-[A-F0-9]{10}$/);
    assert.equal(created.project, projectId);
    assert.equal(created.team, teamId);

    Team.findOne = async () => ({ _id: teamId, project: new mongoose.Types.ObjectId().toString() });
    const mismatch = responseHarness();
    await controller.createTask({ user: { id: owner }, body: { category: "Design", name: "Mockups", description: "Create screens", project: projectId, team: teamId } }, mismatch, assert.fail);
    assert.equal(mismatch.statusCode, 400);
    assert.match(mismatch.body.message, /does not belong/);
  } finally { restores.reverse().forEach((restore) => restore()); }
});

test("updates a task and preserves owner scoping", async () => {
  let query;
  const document = { _id: taskId, taskId: "TSK-ABC" };
  const restore = replaceMethod(Task, "findOneAndUpdate", (filter, update) => {
    query = { filter, update };
    return { populate: async () => document };
  });
  const restoreProject = replaceMethod(Project, "findOne", async () => ({ _id: projectId }));
  const restoreTeam = replaceMethod(Team, "findOne", async () => ({ _id: teamId, project: projectId }));
  try {
    const res = responseHarness();
    await controller.updateTask({ user: { id: owner }, params: { id: taskId }, body: { category: "Build", name: "API", description: "Implement API", project: projectId, team: teamId } }, res, assert.fail);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(query.filter, { _id: taskId, owner });
    assert.equal(query.update.name, "API");
  } finally { restoreTeam(); restoreProject(); restore(); }
});

test("updates project details without changing its generated ID", async () => {
  let update;
  const updatedProject = { _id: projectId, projectId: "PRJ-ORIGINAL", name: "Updated" };
  const restore = replaceMethod(Project, "findOneAndUpdate", async (filter, data) => { update = { filter, data }; return updatedProject; });
  try {
    const res = responseHarness();
    await controller.updateProject({ user: { id: owner }, params: { id: projectId }, body: { name: "Updated", clientName: "Acme", clientId: "AC-1", category: "Web" } }, res, assert.fail);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(update.filter, { _id: projectId, owner });
    assert.equal(update.data.name, "Updated");
    assert.equal(updatedProject.projectId, "PRJ-ORIGINAL");
  } finally { restore(); }
});

test("updates a team's members and project when no tasks depend on it", async () => {
  const otherProject = new mongoose.Types.ObjectId().toString();
  let update;
  const restores = [
    replaceMethod(Project, "findOne", async () => ({ _id: otherProject })),
    replaceMethod(Team, "findOne", async () => ({ _id: teamId, project: projectId })),
    replaceMethod(Team, "findOneAndUpdate", (filter, data) => { update = { filter, data }; return { populate: async () => ({ _id: teamId, ...data, project: { _id: otherProject } }) }; }),
    replaceMethod(Task, "exists", async () => false),
  ];
  try {
    const res = responseHarness();
    const members = [{ name: "Mina", designation: "Lead" }, { name: "Lee", designation: "Engineer" }];
    await controller.updateTeam({ user: { id: owner }, params: { id: teamId }, body: { name: "Updated Team", project: otherProject, members } }, res, assert.fail);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(update.filter, { _id: teamId, owner });
    assert.equal(update.data.project, otherProject);
    assert.equal(update.data.members.length, 2);
  } finally { restores.reverse().forEach((restore) => restore()); }
});

test("prevents changing a team's project while tasks still reference it", async () => {
  let updated = false;
  const restores = [
    replaceMethod(Project, "findOne", async () => ({ _id: projectId })),
    replaceMethod(Team, "findOne", async () => ({ _id: teamId, project: new mongoose.Types.ObjectId() })),
    replaceMethod(Team, "findOneAndUpdate", async () => { updated = true; }),
    replaceMethod(Task, "exists", async () => true),
  ];
  try {
    const res = responseHarness();
    await controller.updateTeam({ user: { id: owner }, params: { id: teamId }, body: { name: "Core", project: projectId, members: [{ name: "Mina", designation: "Designer" }] } }, res, assert.fail);
    assert.equal(res.statusCode, 409);
    assert.equal(updated, false);
  } finally { restores.reverse().forEach((restore) => restore()); }
});

test("deleting a project removes its dependent teams and tasks", async () => {
  let deletedTeams;
  let deletedTasks;
  const restores = [
    replaceMethod(Project, "findOne", async () => ({ _id: projectId })),
    replaceMethod(Project, "deleteOne", async () => undefined),
    replaceMethod(Team, "find", () => ({ select: async () => [{ _id: teamId }] })),
    replaceMethod(Task, "deleteMany", async (filter) => { deletedTasks = filter; }),
    replaceMethod(Team, "deleteMany", async (filter) => { deletedTeams = filter; }),
  ];
  try {
    const res = responseHarness();
    await controller.deleteProject({ user: { id: owner }, params: { id: projectId } }, res, assert.fail);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(deletedTasks, { owner, project: projectId });
    assert.deepEqual(deletedTeams, { owner, project: projectId });
  } finally { restores.reverse().forEach((restore) => restore()); }
});

test("deleting a team removes tasks assigned to it", async () => {
  let deletedTasks;
  const restores = [
    replaceMethod(Team, "findOne", async () => ({ _id: teamId })),
    replaceMethod(Task, "deleteMany", async (filter) => { deletedTasks = filter; }),
    replaceMethod(Team, "deleteOne", async () => undefined),
  ];
  try {
    const res = responseHarness();
    await controller.deleteTeam({ user: { id: owner }, params: { id: teamId } }, res, assert.fail);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(deletedTasks, { owner, team: teamId });
  } finally { restores.reverse().forEach((restore) => restore()); }
});

test("deletes a task only within its owner's scope", async () => {
  let filter;
  const restore = replaceMethod(Task, "findOneAndDelete", async (query) => { filter = query; return { _id: taskId }; });
  try {
    const res = responseHarness();
    await controller.deleteTask({ user: { id: owner }, params: { id: taskId } }, res, assert.fail);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(filter, { _id: taskId, owner });
  } finally { restore(); }
});
