const express = require("express");
const courseRouter = express.Router();
const { createCourse } = require("../controllers/courseController");
const { createLesson } = require("../controllers/lessonController")
const adminMiddleware = require("../middleware/adminMiddleware");

courseRouter.post("/create", adminMiddleware, createCourse);
courseRouter.post("/createLessson", adminMiddleware, createLesson);

module.exports = courseRouter;