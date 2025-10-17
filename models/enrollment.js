const Sequelize = require('sequelize');

const sequelize = require('../util/database');
const Enrollment = sequelize.define('enrollment', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
 
});

module.exports = Enrollment ;
