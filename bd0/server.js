//server instantiate
const express =require('express');
const app = express();

//used to parser req.body in express -> PUT or POST
const bodyParser = require('body-parser');

//specifically parse json data and add it to the request .body object
app.use(bodyParser.json());


//activate the server on 3000 port
app.listen(3000,()=>{
    console.log("server started")
})

//routes
app.get('/',(request,response)=>{
    res.send("hello");
});
app.post('/api/cars',(request,response)=>{
    const{name,brand}=request.body;
    console.log(name);
    console.log(brand);
    response.send("car submitted successfully")
})

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myDatabase',{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=>{
    console.log("connected to database")
})
.catch((error)=>{
    console.error("database connection error:",error)
})