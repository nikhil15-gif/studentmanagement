const Student = require('../models/student.model');
const ApiError = require('../utils/ApiError');

module.exports = (req, res, next) => {
  const error = Student.validate(req.body);
  if (error) return next(new ApiError(400, error));
  next();
};