const mongoose = require('mongoose');
const nodemailer = require("nodemailer");

const fileSchema =new mongoose.Schema({
   name:{
        type:String,
        required:true,
    },
    imageUrl:{
        type:String,
    },
    tags:{
        type:[String],
    },
    email:{
        type:String,
    }

});

//post middleware
fileSchema.post("save", async function(doc) {
    try {
        console.log("DOC", doc);

        if (!doc.email) return;

        let transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            }
        });

        let info = await transporter.sendMail({
            from: `"Ritesh" <${process.env.MAIL_USER}>`,
            to: doc.email,
            subject: `New file uploaded`,
            html: `<h2>Hello</h2>
                   <p>File view here: <a href="${doc.imageUrl}">${doc.imageUrl}</a></p>`
        });

        console.log("Email sent:", info.messageId);

    } catch (error) {
        console.error("Email send error:", error);  // log full error
    }
});

module.exports=mongoose.model('File',fileSchema);