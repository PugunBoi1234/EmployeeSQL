const express = require('express');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');
const employeeController = require('./controllers/employeeController');

const app = express();

// Body parser middleware
app.use(bodyParser.urlencoded({ extended: false }));

// Set up view engine
app.set('view engine', 'ejs');

// Routes
app.get('/', employeeController.getAllEmployees);

// Create an employee (form)
app.get('/employee/create', employeeController.createEmployeeForm);
app.post('/employee/create', employeeController.createEmployee);

// Update an employee (form)
app.get('/employee/update/:id', employeeController.updateEmployeeForm);
app.post('/employee/update/:id', employeeController.updateEmployee);

// Delete an employee
app.post('/employee/delete/:id', employeeController.deleteEmployee);


// Start server
const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
