import express from "express";
import studentController from "../controller/studentController.mjs";

const studentRouter = express.Router();

studentRouter.get('/students', studentController.getStudents)
studentRouter.get('/students/:id', studentController.getStudentById)


export default studentRouter;