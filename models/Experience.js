const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date }, // null = still working
  current: { type: Boolean, default: false },
  periodLabel: { type: String },
  description: { type: [String], default: [] },
  technologies: [{ type: String }],
  sort: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
