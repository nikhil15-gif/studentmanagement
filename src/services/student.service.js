const { readData, writeData } = require('../config/db');
const generateId = require('../utils/generateId');

class StudentService {

  static getAll({ page = 1, limit = 5, search = '' }) {
    let students = readData();

    // Search
    if (search) {
      students = students.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Pagination
    const start = (page - 1) * limit;
    const paginated = students.slice(start, start + limit);

    return {
      total: students.length,
      page,
      limit,
      data: paginated
    };
  }

  static getById(id) {
    const students = readData();
    return students.find(s => s.id === id);
  }

  static create(studentData) {
    const students = readData();

    const newStudent = {
      id: generateId(),
      ...studentData,
      createdAt: new Date().toISOString()
    };

    students.push(newStudent);
    writeData(students);

    return newStudent;
  }

  static update(id, updatedData) {
    const students = readData();
    const index = students.findIndex(s => s.id === id);

    if (index === -1) return null;

    students[index] = { ...students[index], ...updatedData };
    writeData(students);

    return students[index];
  }

  static delete(id) {
    const students = readData();
    const index = students.findIndex(s => s.id === id);

    if (index === -1) return false;

    students.splice(index, 1);
    writeData(students);

    return true;
  }
}

module.exports = StudentService;