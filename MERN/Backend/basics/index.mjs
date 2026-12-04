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
``
app.get('/carimage', (req, res) => {
  // res.sendFile(path.join(dirname, 'car.jpeg'))
  res.sendFile(dirname + '/assets/car.jpeg')
})



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})