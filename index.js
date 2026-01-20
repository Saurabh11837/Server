//app create
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
const app = express();

//PORT find out
const PORT = process.env.PORT || 4000;
//middleware setup
app.use(express.json());  //json data ko read karne ke liye

//file upload middleware setup
import fileUpload from 'express-fileupload';
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));

//db se connect karna hai
import { connectDatabase } from './config/database.js';
connectDatabase();
//cloudinary se connect karna hai
import { cloudinaryConnect } from './config/cloudinary.js';
cloudinaryConnect();

//api routes mount karna hai
import Upload from './routes/FileUploads.js';
app.use('/api/v1/upload', Upload);


//Activate server
app.listen(PORT, ()=>{
    console.log(`Server is working on http://localhost:${PORT}`);
});