const Sequelize = require('sequelize');

const sequelize = require('../util/database');
const Course = sequelize.define('course', {
  courseId: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  title:{
     type:Sequelize.STRING,
     required:true,
      allowNull: false
  },
    description: { type: Sequelize.TEXT, allowNull: true }
});

module.exports = Course ;
