
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (name, email, subject, message) => {

    const { data, error } = await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to: ['umar12066public@gmail.com'],
        replyTo: email,
        subject: `Portfolio Contact: ${subject}`,
        text: `
            Name: ${name}
            Email: ${email}
            Subject: ${subject}
            Message: ${message}
        `
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};
