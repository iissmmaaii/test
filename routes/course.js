const express = require('express');
const courseController = require('../controllers/course');
const router = express.Router();
const authMiddleware = require('../middleware/authjw');  
router.get('/getallcourse', authMiddleware, courseController.getallcourse);
router.post('/enrol', authMiddleware, courseController.enroll);
router.post('/get_my_course', authMiddleware, courseController.getmycourse);



module.exports = router;
