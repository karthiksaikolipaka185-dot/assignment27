const Instructor = require('../models/Instructor');
const Course = require('../models/Course');

exports.createInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.create(req.body);
    res.status(201).json(instructor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getInstructors = async (req, res) => {
  try {
    const instructors = await Instructor.find().populate('courses');
    res.status(200).json(instructors);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findById(req.params.id).populate({
      path: 'courses',
      populate: { path: 'students' }
    });
    if (!instructor) return res.status(404).json({ error: 'Instructor not found' });
    res.status(200).json(instructor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!instructor) return res.status(404).json({ error: 'Instructor not found' });
    res.status(200).json(instructor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteInstructor = async (req, res) => {
  try {
    const instructor = await Instructor.findByIdAndDelete(req.params.id);
    if (!instructor) return res.status(404).json({ error: 'Instructor not found' });
    // Nullify the instructor field in courses they taught
    await Course.updateMany({ instructor: instructor._id }, { $set: { instructor: null } });
    res.status(200).json({ message: 'Instructor deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
