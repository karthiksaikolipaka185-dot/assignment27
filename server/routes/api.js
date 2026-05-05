const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');
const courseController = require('../controllers/courseController');
const instructorController = require('../controllers/instructorController');

// Student Routes
router.route('/students')
  .get(studentController.getStudents)
  .post(studentController.createStudent);
router.route('/students/:id')
  .get(studentController.getStudent)
  .put(studentController.updateStudent)
  .delete(studentController.deleteStudent);

// Course Routes
router.route('/courses')
  .get(courseController.getCourses)
  .post(courseController.createCourse);
router.route('/courses/:id')
  .get(courseController.getCourse)
  .put(courseController.updateCourse)
  .delete(courseController.deleteCourse);
router.post('/courses/:id/assign-instructor', courseController.assignInstructor);
router.post('/courses/:id/enroll', courseController.enrollStudent);

// Instructor Routes
router.route('/instructors')
  .get(instructorController.getInstructors)
  .post(instructorController.createInstructor);
router.route('/instructors/:id')
  .get(instructorController.getInstructor)
  .put(instructorController.updateInstructor)
  .delete(instructorController.deleteInstructor);

module.exports = router;
