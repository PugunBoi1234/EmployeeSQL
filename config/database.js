const Sequelize = require('sequelize');

const sequelize = new Sequelize('employee_db', 'root', 'password', {
  host: 'localhost',
  dialect: 'mysql',
  define: {
    timestamps: true,
  },
});

module.exports = sequelize;
