import nodemailer from 'nodemailer';


const transporter  = nodemailer.createTransport({
    service : "gmail",
    auth : {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

console.log("EMAIL: ",process.env.EMAIL_USER);
console.log("PASS: ",process.env.EMAIL_PASS);


export const sendEmail = async (name, email, subject, message) => {

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        text: `
            Name: ${name}
            Email: ${email}
            Subject: ${subject}
            Message: ${message}
        `
    });

};