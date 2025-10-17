const express = require('express');
const { body, validationResult } = require('express-validator');

const Course = require('../models/course');
const User = require('../models/user');
const Enrollment = require('../models/enrollment');
exports.getallcourse = async (req, res) => {
      try {
    const courses = await Course.findAll();
    return res.status(200).json(courses);
  } catch (err) {
    console.error('Error fetching courses:', err);
    return res.status(500).json({ message: 'Server error' });
  }

}
exports.enroll = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      await transaction.rollback();
      return res.status(400).json({ errors: errors.array() });
    }

    const { courseId } = req.body;
    const userId = req.user.userId; 

    const course = await Course.findByPk(courseId, { transaction });
    if (!course) {
      await transaction.rollback();
      return res.status(404).json({ message: 'Course not found' });
    }

    const already = await Enrollment.findOne({
      where: { userId, courseId },
      transaction
    });

    if (already) {
      await transaction.rollback();
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    await Enrollment.create({ userId, courseId }, { transaction });
    await transaction.commit();

    return res.status(201).json({ message: 'Enrolled successfully' });

  } catch (err) {
    await transaction.rollback();
    console.error('Enroll error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
exports.getmycourse = async (req, res) => {
  try {
    const userId = req.user.userId; 

    const enrollments = await Enrollment.findAll({
      where: { userId },
      attributes: ['courseId'],
    });

    if (!enrollments || enrollments.length === 0) {
      return res.status(404).json({ message: 'You are not enrolled in any courses yet.' });
    }

    const courseIds = enrollments.map((e) => e.courseId);

    const courses = await Course.findAll({
      where: { courseId: courseIds },
      attributes: ['courseId', 'title', 'description'],
      order: [['courseId', 'ASC']],
    });

    return res.status(200).json(courses);

  } catch (err) {
    console.error('Error fetching user courses:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
