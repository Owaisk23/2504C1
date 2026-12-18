import express from "express";
import path from "path";
import fs from "fs";
import { get } from "http";
import Student from "../model/studentSchema.mjs";


// const dirname = path.resolve();
// const dataPath = './data.json';
// const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
// const students = data.students;


let getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    console.log('Students data:', students);

    res.status(200).json({
      message: 'Students data retrieved successfully',
      students: students
    });
  } catch (error) {
    console.error('Error retrieving students data:', error);
    res.status(500).json({
      message: 'INTERNAL SERVER ERROR',
      error: error.message
    });
  }
  // res.json(students);
}


let getStudentById = (req, res) => {
  try {
    const studentId = req.params.id;
    const student = students.find(s => s.id === studentId);

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json({
      message: 'Student data retrieved successfully',
      student: student
    });
  } catch (error) {
    console.error('Error retrieving students data:', error);
    res.status(500).json({
      message: 'INTERNAL SERVER ERROR',
      error: error.message
    });
  }
  // res.json(students);
}

const studentController = {
    getStudents,
    getStudentById
}

export default studentController;