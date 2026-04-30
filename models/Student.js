const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    branch: {
      type: String,
      trim: true,
      default: 'General',
    },
    marks: {
      type: Number,
      min: [0, 'Marks cannot be less than 0'],
      max: [100, 'Marks cannot exceed 100'],
      default: 0,
    },
  },
  {
    timestamps: true,   // adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model('Student', studentSchema);
