const express = require('express');
const router = express.Router();

const teacherController = require('../controllers/teacherController');
const teacherPositionController = require('../controllers/teacherPositionController');

// Teacher routes
router.get('/teachers', teacherController.getTeachers);
router.post('/teachers', teacherController.createTeacher);

// Teacher Position routes
router.get('/teacher-positions', teacherPositionController.getTeacherPositions);
router.post('/teacher-positions', teacherPositionController.createTeacherPosition);

module.exports = router;
