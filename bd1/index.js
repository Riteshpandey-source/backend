const express = require('express');
const app = express();

//load config from env file
require('dotenv').config();
const PORT = process.env.PORT || 4000;

//middleware to parse json data in request body
app.use(express.json());

//import the todo API
const todoRoutes = require('./routes/todo');

//mount the todo API routes
app.use('/api/v1', todoRoutes);

//start server
app.listen(PORT,()=>{
    console.log(`server started on port ${PORT}`);
})

//connect to database
const dbConnect = require('./config/database');
dbConnect();

//default route
app.get('/',(request,response)=>{
    response.send("<h1>Welcome to Todo API</h1>");
})