const Sequelize = require('sequelize');

const sequelize = require('../util/database');

const User = sequelize.define('user', {
  userId: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
    username: {
    type:Sequelize.STRING,
    allowNull: false,
    unique: true
  },
  password:{
     type:Sequelize.STRING,
     required:true
  },
});

module.exports = User;
