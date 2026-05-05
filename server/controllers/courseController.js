const Course = require('../models/Course');
const Instructor = require('../models/Instructor');
const Student = require('../models/Student');

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate('instructor').populate('students');
    res.status(200).json(courses);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('instructor').populate('students');
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.status(200).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.status(200).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    // Remove course from instructors
    await Instructor.updateMany({ courses: course._id }, { $pull: { courses: course._id } });
    // Remove course from students
    await Student.updateMany({ courses: course._id }, { $pull: { courses: course._id } });
    res.status(200).json({ message: 'Course deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Assign instructor to course
exports.assignInstructor = async (req, res) => {
  try {
    const { id } = req.params;
    const { instructorId } = req.body;
    const course = await Course.findById(id);
    const instructor = await Instructor.findById(instructorId);
    
    if (!course || !instructor) return res.status(404).json({ error: 'Course or Instructor not found' });
    
    // Remove from previous instructor if exists
    if (course.instructor) {
      await Instructor.findByIdAndUpdate(course.instructor, { $pull: { courses: course._id } });
    }
    
    course.instructor = instructor._id;
    await course.save();
    
    if (!instructor.courses.includes(course._id)) {
      instructor.courses.push(course._id);
      await instructor.save();
    }
    
    res.status(200).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Enroll student in course
exports.enrollStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { studentId } = req.body;
    const course = await Course.findById(id);
    const student = await Student.findById(studentId);
    
    if (!course || !student) return res.status(404).json({ error: 'Course or Student not found' });
    
    if (!course.students.includes(student._id)) {
      course.students.push(student._id);
      await course.save();
    }
    
    if (!student.courses.includes(course._id)) {
      student.courses.push(course._id);
      await student.save();
    }
    
    res.status(200).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
