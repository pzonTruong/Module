const express = require('express');
const router = express.Router();
const { getTeachers, createTeacher } = require('../controllers/teacherController');

router.get('/teachers', getTeachers);
router.post('/teachers', createTeacher);

module.exports = router;
