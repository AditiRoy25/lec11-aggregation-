const express = require('express');

const {
    createEmployee,
    getEmployees
} = require('../controllers/employee.controller');

const router = express.Router();

router.post('/', createEmployee);

router.get('/', getEmployees);

module.exports = router;