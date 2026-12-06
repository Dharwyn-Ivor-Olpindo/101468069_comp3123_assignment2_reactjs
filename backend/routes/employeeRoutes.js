const express = require('express');
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController');
const {
  createEmployeeValidation,
  updateEmployeeValidation
} = require('../validators/employeeValidator');
const { protect } = require('../middleware/authMiddleware');
const { handleUpload } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use('/employees', protect);

router.get('/employees', getEmployees);
router.get('/employees/search', getEmployees);
router.get('/employees/detail', getEmployeeById);
router.get('/employees/:id', getEmployeeById);

router.post('/employees', handleUpload, createEmployeeValidation, createEmployee);

router.put('/employees', handleUpload, updateEmployeeValidation, updateEmployee);
router.put('/employees/:id', handleUpload, updateEmployeeValidation, updateEmployee);

router.delete('/employees', deleteEmployee);
router.delete('/employees/:id', deleteEmployee);

module.exports = router;