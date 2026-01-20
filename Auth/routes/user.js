const express=require('express');
const router=express.Router();

const User=require('../models/User');
const{login,signup}=require('../controllers/Auth');
const {auth,isStudent,isAdmin}=require('../middlewares/auth');

router.post('/login',login);
router.post('/signup',signup);

//testing route for single middleware
router.get('/test',auth,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to test route"
    })
});

//protected route
router.get('/student',auth,isStudent,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to student route"
    })
});
router.get('/admin',auth,isAdmin,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to admin route"
    })
});

// router.get('/getEmail',auth,async (req,res)=>{
//     try{
//        const id=req.user.id;
//        const user = await User.findById(id);

//        res.status(200).json({
//         success:true,
//         user:user,
//         message:"welcome to email route",
//     });

//     }catch(err){
//         return res.status(500).json({
//             success:false,
//             error:error.message,
//             message:"user email not found"
//         });
//     }


// });
module.exports=router;