// const express = require('express');
import { dir } from 'console';
import express from 'express';
import path from 'path';
const app = express()
const port = 3000

const dirname = path.resolve();

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/contact', (req, res) => {
  res.send('Hello from Contact API!')
})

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






app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})