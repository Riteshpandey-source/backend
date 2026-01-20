const bcrypt = require('bcrypt');
const User = require('../models/User'); //  // ✅ Capitalized model name
const jwt = require('jsonwebtoken');

require('dotenv').config();
// Signup route
exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email }); // ✅ use findOne, not find
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // Secure password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return res.status(200).json({
      success: true,
      message: "User created successfully",
      user: newUser,
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "User cannot be registered, please try again",
    });
  }
};

//login
exports.login=async(req,res)=>{
    try{
       //data fetch
         const{email,password}=req.body;
         //validation on email and password
         if(!email || !password){
             return res.status(400).json({
                 success:false,
                 message:"Please provide email and password"
             });
         }
            //check user
            let user=await User.findOne({email});
            //if user not found
            if(!user){
                return res.status(401).json({
                    success:false,
                    message:"User not found"
                });
    }

    const payload={
        email:user.email,
        id:user._id,
        role:user.role,

    }
    //verify password & generated a jwt token
    if(await bcrypt.compare(password,user.password)){
         //password match
         let token =jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'2h'});
         
      
         user.token=token;
         user.password=undefined;
         
          const options={
              httpOnly:true,
              expires:new Date(Date.now()+3*24*60*60*1000)
          }

         res.cookie('token',token,options).status(200).json({
            success:true,
            token,
            message:"Login successful",
            user
         });

    }

    else{
        //password not match
        return res.status(403).json({
            success:false,
            message:"Incorrect password",
        });
    }
}
catch(err){
    console.log(err);
    return res.status(500).json({
        success:false,
        message:"Unable to login, please try again",
    });
}
}