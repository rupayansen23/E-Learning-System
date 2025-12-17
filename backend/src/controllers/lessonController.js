const Lesson = require("../models/Lesson");

const createLesson = async (req, res) => {
  try {
    const lessonData = req.body;

    // 1️⃣ Required fields (schema-level)
    const requiredFields = ["title", "course", "order", "type"];

    const hasAllFields = requiredFields.every(
      (field) => Object.keys(lessonData).includes(field)
    );

    if (!hasAllFields) {
      return res.status(400).json({
        success: false,
        error: "Some required fields are missing"
      });
    }

    // 2️⃣ Type-specific validation
    if (lessonData.type === "video") {
      if (!lessonData.content?.videoUrl || !lessonData.content?.videoDuration) {
        return res.status(400).json({
          success: false,
          error: "Video lessons require videoUrl and videoDuration"
        });
      }
    }

    if (lessonData.type === "text") {
      if (!lessonData.content?.textContent) {
        return res.status(400).json({
          success: false,
          error: "Text lessons require textContent"
        });
      }
    }

    // 3️⃣ Save lesson
    const lesson = await Lesson.create(lessonData);

    return res.status(201).json({
      success: true,
      data: lesson
    });

  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message
    });
  }
};

module.exports = { createLesson };
