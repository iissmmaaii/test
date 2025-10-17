const User = require('./user');
const Course = require('./course');
const Enrollment=require('./enrollment');
function defineAssociations() {
User.belongsToMany(Course, { through: Enrollment, foreignKey: 'userId' });
Course.belongsToMany(User, { through: Enrollment, foreignKey: 'courseId' });
}
module.exports = defineAssociations;
