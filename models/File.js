import mongoose from 'mongoose';
import nodemailer from 'nodemailer';

const fileSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    imageUrl:{
        type:String,
        required:true,
    },
    tags:{
        type:String,
    },
    email:{
        type:String,
        required:true,
    }
})


// post middleware to log after saving a file
fileSchema.post('save', async function(doc){
    try{
        console.log("New file saved:", doc);

        // TODO: shift this configuration under /config folder
        // create reusable transporter object using the default SMTP transport

        let transporter = nodemailer.createTransport({
            host:process.env.MAIL_HOST,
            auth:{
                user:process.env.MAIL_USER,
                pass:process.env.MAIL_PASS,
            },
        })

        // Send mail
        let info = await transporter.sendMail({
            from: `"File Upload Service" <${process.env.MAIL_USER}>`,
            to: doc.email,
            subject: "New File Uploaded Successfully ✔ on cloudinary",
            html: `
            <h2>Hello Jee</h2> <p>File Uploaded, View here: <a href="${doc.imageUrl}">${doc.imageUrl}</a></p>
                <h1>Thank You!</h1>
            `,

        })
        console.log("INFO", info);
    }
    catch(error){
        console.error("Error in post save middleware:", error);

    }
})

export const File=mongoose.model("File",fileSchema);
