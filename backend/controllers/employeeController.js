const mongoose = require('mongoose');
const { validationResult } = require('express-validator');
const Employee = require('../models/Employee');

const getEmployees = async (req, res, next) => {
  try {
    const { department, designation, search } = req.query;
    const filter = { owner: req.user._id };

    if (department && department.trim()) {
      filter.department = { $regex: department.trim(), $options: 'i' };
    }

    if (designation && designation.trim()) {
      filter.designation = { $regex: designation.trim(), $options: 'i' };
    }

    if (search && search.trim()) {
      const term = search.trim();
      filter.$or = [
        { first_name: { $regex: term, $options: 'i' } },
        { last_name: { $regex: term, $options: 'i' } },
        { email: { $regex: term, $options: 'i' } },
        { department: { $regex: term, $options: 'i' } },
        { designation: { $regex: term, $options: 'i' } }
      ];
    }

    const employees = await Employee.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(employees);
  } catch (err) {
    next(err);
  }
};

const getEmployeeById = async (req, res, next) => {
  try {
    const id = req.params.id || req.query.eid;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid employee ID' });
    }

    const employee = await Employee.findOne({ _id: id, owner: req.user._id });
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json(employee);
  } catch (err) {
    next(err);
  }
};

const createEmployee = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const payload = {
      owner: req.user._id,
      first_name: req.body.first_name.trim(),
      last_name: req.body.last_name.trim(),
      email: req.body.email.trim().toLowerCase(),
      gender: req.body.gender || 'Other',
      designation: req.body.designation.trim(),
      department: req.body.department.trim(),
      salary: Number(req.body.salary),
      date_of_joining: new Date(req.body.date_of_joining),
      profile_picture: req.file ? `/uploads/${req.file.filename}` : req.body.profile_picture || ''
    };

    const created = await Employee.create(payload);
    return res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

const updateEmployee = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const id = req.params.id || req.query.eid;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid employee ID' });
    }

    const updates = { ...req.body };
    if (updates.first_name) updates.first_name = updates.first_name.trim();
    if (updates.last_name) updates.last_name = updates.last_name.trim();
    if (updates.email) updates.email = updates.email.trim().toLowerCase();
    if (updates.designation) updates.designation = updates.designation.trim();
    if (updates.department) updates.department = updates.department.trim();
    if (updates.salary !== undefined) updates.salary = Number(updates.salary);
    if (updates.date_of_joining) updates.date_of_joining = new Date(updates.date_of_joining);
    if (req.file) {
      updates.profile_picture = `/uploads/${req.file.filename}`;
    }

    const updated = await Employee.findOneAndUpdate(
      { _id: id, owner: req.user._id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

const deleteEmployee = async (req, res, next) => {
  try {
    const id = req.params.id || req.query.eid;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid employee ID' });
    }

    const deleted = await Employee.findOneAndDelete({ _id: id, owner: req.user._id });
    if (!deleted) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    return res.status(200).json({ message: 'Employee deleted', id: deleted._id });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};