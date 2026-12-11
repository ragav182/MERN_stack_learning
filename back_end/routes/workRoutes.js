const express = require("express");
const authmiddleware = require("../middleware/authmiddleware");
const {
  listProjects, createProject, updateProject, deleteProject,
  listTeams, createTeam, updateTeam, deleteTeam,
  listTasks, createTask, updateTask, deleteTask,
} = require("../controller/workController");

const router = express.Router();
router.use(authmiddleware);

router.get("/projects", listProjects);
router.post("/projects", createProject);
router.put("/projects/:id", updateProject);
router.delete("/projects/:id", deleteProject);

router.get("/teams", listTeams);
router.post("/teams", createTeam);
router.put("/teams/:id", updateTeam);
router.delete("/teams/:id", deleteTeam);

router.get("/tasks", listTasks);
router.post("/tasks", createTask);
router.put("/tasks/:id", updateTask);
router.delete("/tasks/:id", deleteTask);

module.exports = router;
