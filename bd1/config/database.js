const mongoose =require('mongoose');

require('dotenv').config();

const dbConnect=()=>{
    mongoose.connect(process.env.DATABASE_URL,{
       useNewUrlParser: true,
         useUnifiedTopology: true,
        })
        .then(() => console.log("Database connected successfully"))
        .catch((err) =>{
             console.log("Database connection error:" );
             console.error(err.message);

             //ishka matlab kiya hai? =>⚠️ process.exit(1) — iska matlab kya hai?

           //process.exit() Node.js ka ek built-in function hai jo program ko band (terminate)
           //  kar deta hai.

          //process.exit(0) → Matlab program successfully band hua.

          //process.exit(1) → Matlab program error ke saath band hua.

         //👉 Yahaan process.exit(1) likha gaya hai taaki agar database se connection nahi ho
         //  paaye, to poora server band kar diya jaaye, kyunki bina database ke server sahi se 
         // kaam nahi karega.

             process.exit(1);
        });
    }

    module.exports=dbConnect;
