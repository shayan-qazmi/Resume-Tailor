const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  originalResume: {
    type: String,
    required: true
  },
  jobDescription: {
    type: String,
    required: true
  },
  tailoredResume: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  jobTitle: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  }
});

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  resumes: [resumeSchema],
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
userSchema.index({ email: 1 });
userSchema.index({ 'resumes.date': -1 });

module.exports = mongoose.model('User', userSchema); 