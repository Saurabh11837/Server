

import {File} from '../models/File.js';
import path from 'path';        // iska use file path handle karne ke liye hota hai
import { fileURLToPath } from 'url'; // iska use __dirname nikalne ke liye hota hai
const __filename = fileURLToPath(import.meta.url); //import.meta.url ka matlab: current file ka URL,  fileURLToPath is URL ko normal file path me convert kar deta hai
const __dirname = path.dirname(__filename); //Ab ye __dirname variable me current file ka full path store karega

import { v2 as cloudinary } from 'cloudinary';

// local file upload controller

export const localFileUpload = async (req, res) => {
    try{
        // access file
        // console.log(path);
        // console.log(fileURLToPath);
        // console.log(__filename);
        // console.log(__dirname);

        // 1.Fetch the file
        const file = req.files.file;
        console.log("file aa gaya:", file);

        // 2. Create path where file need to be stored on  server
        const uploadPath= path.join(__dirname,"files",`${Date.now()}-${file.name}`)


        // 3. add path to the move function 
        file.mv(uploadPath,  (err)=>{
            if(err){
                console.error("File move error:", err);
                return res.status(500).json({message: "Internal Server Error"});
            }
        });


        // 4. Create a success response
        res.json({
            success:true,
            message:"Local file uploaded Successfull",
        })
    }
    catch(error){
        console.error("Local file upload error:", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}


function isFileTypeSupported(fileName, supportedTypes){
    return supportedTypes.includes(fileName);

}
async function uploadToCloudinary(file, folder,quality){
    // ye function cloudinary pe file upload karega
    const options={folder};

    if(quality){
        options.quality= quality;
    }
    



    options.resource_type= "auto"; //ye line har type ki file ko upload karne ke liye hai, chahe image ho ya video ya koi aur file type
    console.log("Uploading file to cloudinary with options:", options);
    console.log("File temp path:", file.tempFilePath);
    return await cloudinary.uploader.upload(file.tempFilePath, options);

}

// async function uploadToCloudinary(file,folder,resourceType='image') {
//     const options={
//         folder,
//         resource_type:resourceType
//     };
//     console.log("Uploading file to cloudinary with options:", options);
//     console.log("File temp path :", file.tempFilePath);
//     return await cloudinary.uploader.upload(file.tempFilePath, options);
// }
// image upload ka handler
export const imageUpload= async (req,res)=>{    
    try{
        // Data fetch karna
        const {name, tags, email}= req.body;
        console.log("Data mil gaya:", name, tags, email);

        const file=req.files.imageFile;
        console.log("Image file mil gaya:", file);

        // Validation
        const supportedTypes = ["jpg","jpeg","png","webp"];

        const fileType = file.name.split(".")[1].toLowerCase();
        console.log("File type is:", fileType);
        //using if condition to check file type
        // if(!supportedTypes.includes(fileType)){
        //     return res.status(400).json({
        //         message:"File type not supported. Only jpg, jpeg, png, webp are allowed."
        //     });
        // }

        // using function to check file type, function defined uppar hai
        if(!isFileTypeSupported(fileType, supportedTypes)){
            return res.status(400).json({
                success:false,
                message:"File type not supported. Only jpg, jpeg, png, webp are allowed."
            })  
        }
       
        // file formet supported hai, ab upload karenge cloudinary pe 
        console.log("Uploading to cloudinary...");
        const response = await uploadToCloudinary(file, "Codehelp");
        console.log("Cloudinary response:", response);
        // db me entry save karna hai
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url,
        })

        res.json({
            success:true,
            imageUrl: response.secure_url,
            message:"Image uploaded successfully on cloudinary",
            // fileData
        })

    }
    catch(error){
        console.error("Image upload error:", error);
        res.status(500).json({message: "Internal Server Error --> from controllers --> fileUploads.js --> imageUpload section"});
    }
}



// video upload ka handler
export const videoUpload= async (req,res)=>{
    try{
        // Data fetch karna
        const {name, tags, email}=req.body;
        console.log(name,tags,email);

        const file=req.files.videoFile;
        console.log("Video file mil gaya:", file);
        // Validation
        const supportedTypes=["mp4","mov"];
        const fileType=file.name.split(".")[1].toLowerCase();
        console.log("File Type:", fileType);
        // add a upper limit of 50MB for video files
        const maxSize= 50 * 1024 * 1024; //50MB

        if(!supportedTypes.includes(fileType,supportedTypes)){
            return res.status(400).json({
                success:false,
                message:"File type not supported. Only mp4 and mov are allowed."
            })
        }
        if(file.size > maxSize){
            return res.status(400).json({
                success:false,
                message:"File size too large. Max size allowed is 50MB."
            })
        }

        // file formet supported hai, ab upload karenge cloudinary pe
        const response= await uploadToCloudinary(file,"Codehelp");

        // db me entry save karna hai
        const fileData= await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url,

        })
        res.json({
            success:true,
            imageUrl: response.secure_url,
            message:"Video uploaded successfully on cloudinary",
            fileData
        })
    }
    catch(error){
        console.error("Video upload error:", error);
        res.status(500).json({
            success:false,
            message: "Internal Server Error"
        });
    }
}


// image size reducer handler
export const imageSizeReducer= async (req,res)=>{
    try{
        // Data fetch karna
        const {name, tags, email}=req.body;
        console.log(name,tags,email);

        const file=req.files.imageFile;
        console.log("Image file mil gaya:", file);

        // Validation
        const supportedTypes=["jpg","jpeg","png","webp"];
        const fileType=file.name.split(".")[1].toLowerCase();
        console.log("File Type:", fileType);

        // file type check kar rahe hai
        if(!supportedTypes.includes(fileType,supportedTypes)){
            return res.status(400).json({
                success:false,
                message:"File type not supported. Only jpg, jpeg, png, webp are allowed."
            })
        }
        // file formet supported hai, ab upload karenge cloudinary pe
        const response= await uploadToCloudinary(file,"Codehelp",30);
        // db me entry save karna hai
        const fileData= await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url,
        })

        res.json({
            success:true,
            imageUrl: response.secure_url,
            message:"Image uploaded successfully on cloudinary",
            // fileData
        })

    }
    catch(error){   
        console.error("Image size reducer error:", error);
        res.status(500).json({
            success:false,
            message: "Internal Server Error"
        });
    }
}