

//importing models
const Post =require('../models/postModel');
const Comment=require('../models/commentModel');

//business logic 
exports.createComment=async(request,response)=>{
try{
   //fetch data from request body
    const{post,user,body}=request.body;
    //create a new comment object and insert in Db
    const comment=new Comment({post,user,body});

    //save the new comment into the database
    const savedComment=await comment.save();
    //find the post by id and update its comments array
    const updatedPost=await Post.findByIdAndUpdate(post,{
        $push:{comments:savedComment._id}
    },{
        new:true//to return the updated post object
    })
    .populate('comments')//populate the comments array with comment objects
    .exec();

    response.json({
       post:updatedPost,
        
    });
}
catch(error){
    response.status(500).json({
        status:"error",
        message:error.message
    });
}
}