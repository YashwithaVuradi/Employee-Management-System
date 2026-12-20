
const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// POST - Add a new employee
router.post("/", async (req, res) => {
    try {
        const employee = new Employee(req.body);
        await employee.save();

        res.status(201).json({
            message: "Employee Added Successfully",
            data: employee
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Employee ID or email already exists"
            });
        }

        res.status(400).json({ message: error.message });
    }
});

// GET - Display all employees with pagination
router.get("/", async (req, res) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.max(1, Number(req.query.limit) || 5);
        const skip = (page - 1) * limit;

        const employees = await Employee.find()
            .skip(skip)
            .limit(limit);

        const totalEmployees = await Employee.countDocuments();

        res.status(200).json({
            page: page,
            limit: limit,
            totalEmployees: totalEmployees,
            totalPages: Math.ceil(totalEmployees / limit),
            data: employees
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET - Display employees by department
router.get("/department/:department", async (req, res) => {
    try {
        const employees = await Employee.find({
            department: req.params.department
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Search employees by firstName
router.get("/search/:firstName", async (req, res) => {
    try {
        const employees = await Employee.find({
            firstName: req.params.firstName
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Display employees whose salary is greater than specified amount
router.get("/salary/above/:amount", async (req, res) => {
    try {
        const amount = Number(req.params.amount);

        if (Number.isNaN(amount)) {
            return res.status(400).json({
                message: "Salary amount must be a number"
            });
        }

        const employees = await Employee.find({
            salary: { $gt: amount }
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Count total employees
router.get("/count", async (req, res) => {
    try {
        const totalEmployees = await Employee.countDocuments();

        res.status(200).json({
            totalEmployees: totalEmployees
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Filter employees by designation
router.get("/designation/:designation", async (req, res) => {
    try {
        const employees = await Employee.find({
            designation: req.params.designation
        });

        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Display one employee using employeeId
router.get("/:id", async (req, res) => {
    try {
        const employee = await Employee.findOne({
            employeeId: req.params.id
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT - Update employee details using employeeId
router.put("/:id", async (req, res) => {
    try {
        const data = { ...req.body };
        delete data.employeeId;
        delete data._id;

        const employee = await Employee.findOneAndUpdate(
            { employeeId: req.params.id },
            { $set: data },
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Updated Successfully",
            data: employee
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        res.status(400).json({ message: error.message });
    }
});

// DELETE - Remove employee using employeeId
router.delete("/:id", async (req, res) => {
    try {
        const employee = await Employee.findOneAndDelete({
            employeeId: req.params.id
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee Not Found"
            });
        }

        res.status(200).json({
            message: "Employee Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
