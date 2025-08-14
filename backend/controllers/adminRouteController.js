// controllers/adminRouteController.js
const Skill = require("../models/skills");
const Experience=require("../models/experiences")
const Project = require("../models/projects.js");
// @desc   Add new skill
// @route  POST /api/admin/skills
// @access Private (later add auth)
const addSkill = async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const savedSkill = await skill.save();
    res.status(201).json(savedSkill);
  } catch (err) {
    console.error("Error adding skill:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc   Update skill
// @route  PUT /api/admin/skills/:id
// @access Private
const updateSkill = async (req, res) => {
  try {
    const updated = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Skill not found" });
    res.json(updated);
  } catch (err) {
    console.error("Error updating skill:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc   Delete skill
// @route  DELETE /api/admin/skills/:id
// @access Private
const deleteSkill = async (req, res) => {
  try {
    const deleted = await Skill.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Skill not found" });
    res.json({ message: "Skill deleted successfully" });
  } catch (err) {
    console.error("Error deleting skill:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// Experiences_______________________

// @desc   add Experience 
// @route  POST /api/admin/experiences
// @access Private

const addExperience = async (req, res) => {
  try {
    const { companyName, role, description, logoSrc, startDate, endDate } = req.body;
    const newExperience = new Experience({
      companyName,
      role,
      description,
      logoSrc,
      startDate,
      endDate
    });
    await newExperience.save();
    res.status(201).json(newExperience);
  } catch (error) {
    res.status(500).json({ message: "Error adding experience", error });
  }
};


// @desc   Update Experience
// @route  PUT /api/admin/experiences/:id
// @access Private
const updateExperience = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedExperience = await Experience.findByIdAndUpdate(
      id,
      req.body, // fields to update come from request body
      { new: true, runValidators: true }
    );

    if (!updatedExperience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    res.status(200).json(updatedExperience);
  } catch (error) {
    res.status(500).json({ message: "Error updating experience", error });
  }
};

// @desc   Delete Experience
// @route  DELETE /api/admin/experiences/:id
// @access Private
const deleteExperience = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedExperience = await Experience.findByIdAndDelete(id);

    if (!deletedExperience) {
      return res.status(404).json({ message: "Experience not found" });
    }

    res.status(200).json({ message: "Experience deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting experience", error });
  }
};




//Projects ___________________________________________
// @desc   Add Project
// @route  POST /api/admin/projects
// @access Private
const addProject = async (req, res) => {
  try {
    const { title, link, description, img, startDate, endDate } = req.body;
    const newProject = new Project({
      title,
      link,
      description,
      img,
      startDate,
      endDate
    });
    await newProject.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ message: "Error adding project", error });
  }
};

// @desc   Update Project
// @route  PUT /api/admin/projects/:id
// @access Private
const updateProject = async (req, res) => {
  try {
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProject) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json(updatedProject);
  } catch (error) {
    res.status(500).json({ message: "Error updating project", error });
  }
};

// @desc   Delete Project
// @route  DELETE /api/admin/projects/:id
// @access Private
const deleteProject = async (req, res) => {
  try {
    const deletedProject = await Project.findByIdAndDelete(req.params.id);
    if (!deletedProject) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting project", error });
  }
};
module.exports = { addSkill, updateSkill, deleteSkill ,addExperience,updateExperience,deleteExperience,addProject,updateProject,deleteProject};
