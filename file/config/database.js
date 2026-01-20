const mongoose=require('mongoose');

require('dotenv').config();

exports.connect=()=>{
    mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser:true,
        useUnifiedTopology:true,
    })
    .then(()=>{
        console.log("database connected")
    })
    .catch((err)=>{
        console.log("database connection failed");
        console.error(err);
        process.exit(1);
    })
}