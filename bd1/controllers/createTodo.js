// import the model
const Todo=require('../models/Todo');

//define router handler

exports.createTodo=async(request,response)=>{
try{
    //extract title and description from request body
    const{title,description}=request.body;
    //create a new todo object and insert in Db
    const reponse =await Todo.create({title,description});
    //send a json reponse with a success flag
    response.status(200).json({
        success:true,
        data:reponse,
        message:"todo created successfully"
}
    );
}

catch(error){
console.error("error in creating todo");
console.log(error);
response.status(500).json({
    success:false,
   data:"internal server error",
   message:error.message,
});

}
}