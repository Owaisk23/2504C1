// const express = require('express');
import { Console } from 'console';    
import express from 'express';
import path from 'path';
import fs from 'fs';
import studentRouter from './routes/studentRoutes.mjs';
import productRouter from './routes/productRoutes.mjs';
import mongoose from 'mongoose';



const app = express()
const port = 3000

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api', studentRouter);
app.use('/products', productRouter);

main().catch(err => console.log(err));

async function main(){
  await mongoose.connect('mongodb+srv://owaisahmedkhan:owais123@cluster0.mbgw7ps.mongodb.net/University');
  console.log('MongoDB connected successfully');
}



// const dirname = path.resolve();
// const dataPath = './data.json';
// const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
// const students = data.students;



// //Fetch all students
// app.get('/students', (req, res) => {
//   try {
//     console.log('Students data:', students);

//     res.status(200).json({
//       message: 'Students data retrieved successfully',
//       students: students
//     });
//   } catch (error) {
//     console.error('Error retrieving students data:', error);
//     res.status(500).json({
//       message: 'INTERNAL SERVER ERROR',
//       error: error.message
//     });
//   }
//   // res.json(students);
// });

// // By ID
// app.get('/students/:id', (req, res) => {
//   try {
//     const studentId = req.params.id;
//     const student = students.find(s => s.id === studentId);

//     if (!student) {
//       return res.status(404).json({
//         message: 'Student not found'
//       });
//     }

//     res.status(200).json({
//       message: 'Student data retrieved successfully',
//       student: student
//     });
//   } catch (error) {
//     console.error('Error retrieving students data:', error);
//     res.status(500).json({
//       message: 'INTERNAL SERVER ERROR',
//       error: error.message
//     });
//   }
//   // res.json(students);
// });

// //Add Students
// app.post('/students', (req, res) => {
//   try {
//     const { stdName, stdImages, stdAge, stdCountry } = req.body;

//     const newStudent = {
//       id: (students.length + 1).toString(),
//       stdName,
//       stdImages,
//       stdAge,
//       stdCountry
//     };
   
//     students.push(newStudent);

//     fs.writeFileSync(dataPath, JSON.stringify({ students }, null, 2));

//     res.status(201).json({
//       message: 'Student added successfully',
//       student: newStudent
//     });

//   } catch (error) {
//     console.error('Error adding student:', error);
//     res.status(500).json({
//       message: 'INTERNAL SERVER ERROR',
//       error: error.message
//     });
//   }
// });

// //Delete Students By ID
// app.delete('/students/:id', (req, res) => {
//   try {
//     const studentId = req.params.id;
//     const studentIndex = students.findIndex(s => s.id === studentId);

//     if(studentIndex === -1) {
//       return res.status(404).json({
//         message: 'Student not found'
//       });
//     }

//     students.splice(studentIndex, 1);

//     fs.writeFileSync(dataPath, JSON.stringify({ students }, null, 2));

//     res.status(200).json({
//       message: 'Student deleted successfully'
//     });
//   } catch (error) {
//     console.error('Error deleting student:', error);
//     res.status(500).json({
//       message: 'INTERNAL SERVER ERROR',
//       error: error.message
//     });
//   }
// });

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.get('/contact', (req, res) => {
//   res.send('Hello from Contact API!')
// })

// app.get('/about', (req, res) => {
//   res.send('Hello from About API!')
// })

// app.get('/carimage', (req, res) => {
//   // res.sendFile(path.join(dirname, 'car.jpeg'))
//   res.sendFile(dirname + '/assets/car.jpeg')
// })

// app.use('/home', express.static(dirname, {index: '/assets/index.html'}))

// //ROUTER PARAMETER (They are called dynamic router + compulsory parameters)
// app.get('/products/:id', (req, res) => {
//   res.send(`Product ID is ${req.params.id}`)
// })

// app.get('/posts/:id', (req, res) => {
//   let postId = req.params.id;

//   let postObj = [
//     { postId: 1, title: 'Post 1', content: 'Content for post 1' },
//     { postId: 2, title: 'Post 2', content: 'Content for post 2' },
//     { postId: 3, title: 'Post 3', content: 'Content for post 3' }
//   ]
  
//   postObj.map((post) => {
//     if(post.postId == postId){
//       console.log(post)
//       postObj = post;
//     }
//   })

//   res.json(postObj);
// })

// // QUERY PARAMETERS (They are called optional parameters)
// app.get('/categories', (req, res) => {
//   if(req.query.name){
//     res.send(`Category name is ${req.query.name}`)
//   } else {
//     res.send('All categories')
//   }
// })

// //REQUEST BODY PARAMETERS
// app.get('/contact', (req, res) => {
//   const name = req.body.name;
//   const email = req.body.email;
//   const message = req.body.message;

//   res.json(`Name: ${name}, Email: ${email}, Message: ${message}`)
// })


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})