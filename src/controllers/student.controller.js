const StudentService = require('../services/student.service');
const Student = require('../models/student.model');
const ApiError = require('../utils/ApiError');

exports.createStudent = (req, res, next) => {
  const error = Student.validate(req.body);
  if (error) return next(new ApiError(400, error));

  const student = StudentService.create(req.body);
  res.status(201).json(student);
};

exports.getAllStudents = (req, res) => {
  const { page, limit, search } = req.query;

  const result = StudentService.getAll({
    page: Number(page),
    limit: Number(limit),
    search
  });

  res.status(200).json(result);
};

exports.getStudentById = (req, res, next) => {
  const student = StudentService.getById(req.params.id);

  if (!student) return next(new ApiError(404, 'Student not found'));

  res.status(200).json(student);
};

exports.updateStudent = (req, res, next) => {
  const student = StudentService.update(req.params.id, req.body);

  if (!student) return next(new ApiError(404, 'Student not found'));

  res.status(200).json(student);
};

exports.deleteStudent = (req, res, next) => {
  const deleted = StudentService.delete(req.params.id);

  if (!deleted) return next(new ApiError(404, 'Student not found'));

  res.status(200).json({ message: 'Deleted successfully' });
};