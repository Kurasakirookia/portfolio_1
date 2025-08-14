// routes/adminRoute.js
const express = require("express");
const router = express.Router();
const { addSkill, updateSkill, deleteSkill,addExperience, updateExperience, deleteExperience, addProject, updateProject, deleteProject } = require("../controllers/adminRouteController");

// CRUD routes for skills
router.post("/skills", addSkill);
router.put("/skills/:id", updateSkill);
router.delete("/skills/:id", deleteSkill);

router.post("/experiences",addExperience);
router.put("/experiences/:id",updateExperience);
router.delete("experiences/:id",deleteExperience)


router.post("/projects",addProject);
router.put("/projects/:id",updateProject);
router.delete("/projects/:id",deleteProject);
module.exports = router;
