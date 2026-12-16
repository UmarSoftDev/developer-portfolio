import mongoose from "mongoose";



const contactSchema = new mongoose.Schema({
    name: {
        type : String,
        trim: true,
        required: true

    },

    email : {
        type : String,
         trim: true,
         lowercase: true,
        required : true
    },

    subject: {
        type: String,
         trim: true,
        required: true
    },

    message: {
        type: String,
         trim: true,
        required: true
    }
})

const Contact = mongoose.model("Contact", contactSchema);


export default Contact;