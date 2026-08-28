const router = require('express').Router({ mergeParams: true });
const { getLessons, getLesson, createLesson, updateLesson, deleteLesson } = require('../controllers/lessonController');
const { protect } = require('../middlewares/authMiddleware');
const { authorize } = require('../middlewares/roleMiddleware');

router.get('/', protect, getLessons);
router.get('/:id', protect, getLesson);
router.post('/', protect, authorize('provider'), createLesson);
router.put('/:id', protect, authorize('provider'), updateLesson);
router.delete('/:id', protect, authorize('provider'), deleteLesson);

module.exports = router;
