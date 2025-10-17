const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const sequelize = require('../util/database'); 
const User = require('../models/user');

const secret = 'your_jwt_secret_here';

exports.signup = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      await transaction.rollback();
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    const existing = await User.findOne({ where: { username } });
    if (existing) {
      await transaction.rollback();
      return res.status(400).json({ message: 'Username already taken' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hashed }, { transaction });

    await transaction.commit();

    return res.status(201).json({ id: user.id, username: user.username });

  } catch (err) {
    await transaction.rollback();
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
exports.login = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      await transaction.rollback();
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });
    if (!user) {
      await transaction.rollback();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      await transaction.rollback();
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      secret,
      { expiresIn: '1h' }
    );

    await transaction.commit();
    return res.status(200).json({
      message: 'Login successful',
      token,
      user: { id: user.id, username: user.username }
    });

  } catch (err) {
    await transaction.rollback();
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};