const express = require('express');
const app=express();

//Port find karna
require('dotenv').config();
const PORT =process.env.PORT || 3000;

// middleware
app.use(express.json());

// for file upload
const fileUpload = require('express-fileupload');

app.use(fileUpload({
  useTempFiles:true,
  tempFileDir:'/temp'
}));

// database connection
const db = require('./config/database');
db.connect();

// cloudinary connection
const cloudinary = require('./config/cloudinary');
cloudinary.cloudinaryConnect();

// route import and mount
const Upload=require('./routes/FileUpload');
app.use('/api/v1/upload', Upload);

// activate the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});