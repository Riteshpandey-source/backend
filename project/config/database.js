const mongoose =require('mongoose');
require('dotenv').config();

exports.connect=()=>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
       useUnifiedTopology: true

    })
    .then(()=>console.log("database is connected successfully"))
     .catch((error)=>{
        console.log("database is failed");
        console.error(error);
        process.exit(1);
     })
}