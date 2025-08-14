// routes/homeRoute.js
const express = require("express");
const router = express.Router();
const { getSkills,getExperiences, getProjects } = require("../controllers/homeRouteController");

// Public route to get skills
router.get("/skills", getSkills);
router.get("/experiences",getExperiences);
router.get("/projects",getProjects)
module.exports = router;
