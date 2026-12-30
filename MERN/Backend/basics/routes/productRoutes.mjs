import express from "express";
import productController from "../controller/productController.mjs";

const productRouter = express.Router();

// studentRouter.get('/students', studentController.getStudents)
// studentRouter.get('/students/:id', studentController.getStudentById)

productRouter.post('/', productController.create)

// productRouter.get('/', productController.getAll)


export default productRouter;