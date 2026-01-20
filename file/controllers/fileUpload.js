const File = require('../models/File');
const cloudinary = require("cloudinary").v2;
require('dotenv').config();



//local file upload -> handler function
exports.localFileUpload = async (req, res) => {
    try {
        //fetch file
        const file = req.files.file;
        console.log("file milgaya->", file);

        //create path where file need to be stored on server
        let path = __dirname + '/files/' + Date.now() + `.${file.name.split('.')[1]}`;
        console.log("PATH->", path);

        //add path to the move function
        file.mv(path, (err) => {
            if (err) {
                console.log("File move error:", err);
                return res.status(500).json({
                    success: false,
                    message: "File move failed",
                });
            }

            //create a successful response
            res.json({
                success: true,
                message: "local file uploaded successfully"
            });
        });
    }
    catch (error) {
        console.log("not able");
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// ---------------------------------------------------

function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

// ✅ Typo fix: function name should be 'Cloudinary' not 'Cloundinary'
async function uploadFileToCloudinary(file, folder,quality) {
    const options = { folder };
    console.log("temp file path", file.tempFilePath);
    if(quality){
        options.quality=quality;
    }
    options.resource_type ="auto";
    return await cloudinary.uploader.upload(file.tempFilePath, options);
}

// ---------------------------------------------------
//image upload ka handler
exports.imageUpload = async (req, res) => {
    try {
        //data fetch
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile;
        console.log(file);

        //validation
        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.').pop().toLowerCase();

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "file format not supported",
            });
        }

        //file format is supported
        const response = await uploadFileToCloudinary(file, "rit");
        console.log(response);

        // ✅ define imageUrl properly before using
        const imageUrl = response.secure_url;

        // ✅ db me entry save karni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: 'image successfully uploaded',
        });
    }
    catch (error) {
        console.error(error);
        res.status(400).json({
            success: false,
            message: "something went wrong",
        });
    }
}

//video upload ka handler

exports.videoUpload = async(req,res)=>{
    try{
        //data fetch
        const{name,tags,email}=req.body;
        console.log(name,tags,email);

        const file = req.files.videoFile;

        //validation

          const supportedTypes = ["mp4", "mov"];
        const fileType = file.name.split('.').pop().toLowerCase();
 //todo:add a upper limit of 5mb for video
        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "file format not supported",
            });
        }
        //file format supported hai
         const response = await uploadFileToCloudinary(file, "rit");
        console.log(response);

        // ✅ db me entry save karni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: 'video successfully uploaded',
        });
    }
    catch(error){

        console.log(error);
        res.status(400).json({
            success:false,
            message:'something went wrong',
        })
    }
}

//imageSizeReducer
exports.imageSizeReducer = async(req,res)=>{
    try {
        //data fetch
        const { name, tags, email } = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile;
        console.log(file);

        //validation
        const supportedTypes = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.').pop().toLowerCase();

        if (!isFileTypeSupported(fileType, supportedTypes)) {
            return res.status(400).json({
                success: false,
                message: "file format not supported",
            });
        }

        //file format is supported
        const response = await uploadFileToCloudinary(file, "rit",30);
        console.log(response);

        // ✅ define imageUrl properly before using
        const imageUrl = response.secure_url;

        // ✅ db me entry save karni hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl
        });

        res.json({
            success: true,
            imageUrl: response.secure_url,
            message: 'image successfully uploaded',
        });
    }
    catch(error){

        console.log(error);
        res.status(400).json({
            success:false,
            message:'something went wrong',
        })
    }
}

 