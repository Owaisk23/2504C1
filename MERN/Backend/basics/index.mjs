// const express = require('express');
import { Console } from 'console';    
import express from 'express';
import path from 'path';
import fs from 'fs';

const app = express()
const port = 3000

app.use(express.json());

const dirname = path.resolve();
const dataPath = './data.json';
const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const students = data.students;

app.get('/students', (req, res) => {
  try {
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
});




app.get('/', (req, res) => {
  res.send('Hello World!')
})

// app.get('/contact', (req, res) => {
//   res.send('Hello from Contact API!')
// })

app.get('/about', (req, res) => {
  res.send('Hello from About API!')
})

app.get('/carimage', (req, res) => {
  // res.sendFile(path.join(dirname, 'car.jpeg'))
  res.sendFile(dirname + '/assets/car.jpeg')
})

app.use('/home', express.static(dirname, {index: '/assets/index.html'}))

//ROUTER PARAMETER (They are called dynamic router + compulsory parameters)
app.get('/products/:id', (req, res) => {
  res.send(`Product ID is ${req.params.id}`)
})

app.get('/posts/:id', (req, res) => {
  let postId = req.params.id;

  let postObj = [
    { postId: 1, title: 'Post 1', content: 'Content for post 1' },
    { postId: 2, title: 'Post 2', content: 'Content for post 2' },
    { postId: 3, title: 'Post 3', content: 'Content for post 3' }
  ]
  
  postObj.map((post) => {
    if(post.postId == postId){
      console.log(post)
      postObj = post;
    }
  })

  res.json(postObj);
})

// QUERY PARAMETERS (They are called optional parameters)
app.get('/categories', (req, res) => {
  if(req.query.name){
    res.send(`Category name is ${req.query.name}`)
  } else {
    res.send('All categories')
  }
})

//REQUEST BODY PARAMETERS
app.get('/contact', (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const message = req.body.message;

  res.json(`Name: ${name}, Email: ${email}, Message: ${message}`)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})