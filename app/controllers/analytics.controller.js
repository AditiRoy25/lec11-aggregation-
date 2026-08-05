const Employee = require('../models/Employee');

exports.departmentWiseSalary = async (req, res) => {

    try {

        const report = await Employee.aggregate([

            {
                $group: {

                    _id: '$department',

                    totalSalary: {
                        $sum: '$salary'
                    },

                    averageSalary: {
                        $avg: '$salary'
                    },

                    totalEmployees: {
                        $sum: 1
                    }
                }
            },

            {
                $sort: {
                    totalSalary: -1
                }
            }

        ]);

        res.status(200).json({
            success: true,
            report
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.topSalaryEmployees = async (req, res) => {

    try {

        const employees = await Employee.aggregate([

            {
                $sort: {
                    salary: -1
                }
            },

            {
                $limit: 5
            }

        ]);

        res.status(200).json({
            success: true,
            employees
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};