const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const employeeRoutes = require('./app/routes/employee.routes');
const analyticsRoutes = require('./app/routes/analytics.routes');
const errorMiddleware= require("./app/middleware/errorMiddleware")
const app = express();

app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use()

app.use('/api/employees', employeeRoutes);
app.use('/api/analytics', analyticsRoutes);

module.exports = app;