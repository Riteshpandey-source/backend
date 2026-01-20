 //auth,isStudent,isAdmin

 const jwt=require('jsonwebtoken');
    require('dotenv').config();

    exports.auth=async(req,res,next)=>{
        try{
            //extract jwt token
            //pending:other way to fetch token
            console.log("cookies",req.cookies.token);
            console.log("body",req.body.token);
            //console.log("header",req.header('Authorization'));

            const token=req.body.token || req.cookies.token || req.header('Authorization').replace('Bearer ','');

            if(!token){
                return res.status(401).json({
                    success:false,
                    message:"No token provided"
                });
            }
            //verify token
            try{
            const decoded=jwt.verify(token,process.env.JWT_SECRET);
            req.user=decoded;
          
            }catch(err){
                return res.status(401).json({
                    success:false,
                    message:"Token verification failed"
                });
            }
            next();
        }catch(error){
            return res.status(401).json({
                success:false,
                message:"Invalid token"
            });
        }
    };

    exports.isStudent=(req,res,next)=>{
        try{
        if(req.user.role!=="Student"){
            return res.status(401).json({
                success:false,
                message:"Access denied"
            });
        }
        //  next middleware main procced kar sakta hai 
        next();
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"user role is not matching"
        });

    }
    };

    exports.isAdmin=(req,res,next)=>{
        try{
        if(req.user.role!=="admin"){
            return res.status(403).json({
                success:false,
                message:"Access denied"
            });
        }
        next();
    }catch(err){
        return res.status(500).json({
            success:false,
            message:"user role is not matching"
        });

    }
    };

