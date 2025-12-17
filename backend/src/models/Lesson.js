const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  order: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['video', 'text'],
    required: true
  },
  content: {
    // For video lessons
    videoUrl: String,
    videoDuration: Number, // in seconds
    
    // For text lessons
    textContent: String,
  }
});

module.exports = mongoose.model('Lesson', lessonSchema);