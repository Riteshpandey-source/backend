const Todo =require('../models/Todo');

exports.updateTodo=async(request,response)=>{
try{
    //extract id from request params
    const{id}=request.params;
    //extract title and description from request body
    const{title,description}=request.body;
    //find the todo by id and update
    const todo=await Todo.findByIdAndUpdate(
        {_id:id},
        { title, description,updatedAt:Date.now()}, 
        { new: true }
    );

    //response
    response.status(200).json({
        success: true,
        data: todo,
        message: " updated successfully"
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