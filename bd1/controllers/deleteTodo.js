const Todo =require('../models/Todo');

exports.deleteTodo=async(request,response)=>{
try{
    //extract id from request params
    const{id}=request.params;
    //find the todo by id and delete
  await Todo.findByIdAndDelete({_id:id});

  response.json({
    success: true,
    message: " deleted successfully"
    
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