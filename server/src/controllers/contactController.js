
import Contact from "../models/contacts.js";


import { sendEmail } from "../services/emailService.js";


const createContact = async function(req, res){

    try {

         const {name , email , subject , message} = req.body;

    if(!name || !email || !subject || !message){
       return res.status(400).json({
            success: false,
            message: "all feilds are required"
        })
    }

    const newContact = await Contact.create({
        name , email , subject , message
    });


     // Send email notification
        try {

            await sendEmail(name, email, subject, message);

        } catch (emailError) {

            console.log("Email sending failed:", emailError.message);

        }

    res.status(201).json({
          success: true,
          message: "Your message has been sent successfully!"
    });
        
    } catch (error) {
        console.log("contact creation fail: ", error.message);
        res.status(500).json({
            success : false,
            message: "Something went wrong. Please try again later."
        })
    }

   

}




export {createContact};
