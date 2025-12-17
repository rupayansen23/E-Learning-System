const Course = require("../models/Course");

const createCourse = async (req, res) => {
  try {
    const courseData = req.body;
    console.log("hii");
    const requiredFields = [
      "title",
      "description",
      "instructor",
      "category"
    ];
    const hasAllFields = requiredFields.every(
      (field) => Object.keys(courseData).includes(field)
    );

    if (!hasAllFields) {
      return res.status(400).json({
        success: false,
        error: "Some required fields are missing"
      });
    }
    const course = await Course.create(courseData);
    return res.status(201).json({
      success: true,
      data: course
    });

  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

module.exports = { createCourse };
