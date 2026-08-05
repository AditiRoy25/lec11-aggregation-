const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({

    firstName: {
        type: String,
        required: true
    },

    lastName: {
        type: String,
        required: true
    },

    gender: {
        type: String,
        enum: ['male', 'female']
    },

    email: {
        type: String,
        unique: true
    },

    salary: {
        type: Number,
        required: true
    },

    department: {
        type: String,
        required: true
    },

    city: String,

    skills: [String]

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'Employee',
    employeeSchema
);