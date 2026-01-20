const Todo =require('../models/Todo');

exports.getTodo=async(request,response)=>{
try{
    //fetch all todos from Db
   const todos=await Todo.find({});

   //response 
   response.status(200).json({
    success:true,
    data:todos,
    message:"todos fetched successfully"
   });
} catch(error){
    console.error("error in fetching todos");
    console.log(error);
    response.status(500).json({
        success:false,
        data:"internal server error",
        message:error.message,
    });
}
};