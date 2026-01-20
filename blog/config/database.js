const mongoose=require('mongoose');

require('dotenv').config();

const dbconnect =()=>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true,
    })
    .then(console.log("database connected successfully"))
    .catch((err)=>{
        console.log("database connection error:");
        console.error(err.message);

        process.exit(1);
    });
}

module.exports=dbconnect;