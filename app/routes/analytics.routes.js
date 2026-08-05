const express = require('express');

const {
    departmentWiseSalary,
    topSalaryEmployees
} = require('../controllers/analytics.controller');

const router = express.Router();

router.get('/department-salary', departmentWiseSalary);

router.get('/top-salary', topSalaryEmployees);

module.exports = router;