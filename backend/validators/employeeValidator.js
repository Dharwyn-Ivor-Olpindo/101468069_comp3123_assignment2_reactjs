const { body } = require('express-validator');

const createEmployeeValidation = [
  body('first_name').trim().notEmpty().withMessage('First name is required'),
  body('last_name').trim().notEmpty().withMessage('Last name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('gender').optional().isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender'),
  body('designation').trim().notEmpty().withMessage('Designation is required'),
  body('department').trim().notEmpty().withMessage('Department is required'),
  body('salary').isFloat({ min: 0 }).withMessage('Salary must be a non-negative number'),
  body('date_of_joining').notEmpty().withMessage('Date of joining is required')
];

const updateEmployeeValidation = [
  body('first_name').optional().trim().notEmpty().withMessage('First name cannot be empty'),
  body('last_name').optional().trim().notEmpty().withMessage('Last name cannot be empty'),
  body('email').optional().trim().isEmail().withMessage('Valid email is required'),
  body('gender').optional().isIn(['Male', 'Female', 'Other']).withMessage('Invalid gender'),
  body('designation').optional().trim().notEmpty().withMessage('Designation cannot be empty'),
  body('department').optional().trim().notEmpty().withMessage('Department cannot be empty'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be a non-negative number'),
  body('date_of_joining').optional().notEmpty().withMessage('Date of joining cannot be empty')
];

module.exports = { createEmployeeValidation, updateEmployeeValidation };