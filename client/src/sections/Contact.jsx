import './Contact.css';


import submitContact from '../services/contactServices';


import { MdOutlineEmail } from "react-icons/md";
import { FiGithub } from "react-icons/fi";
import { FiLinkedin } from "react-icons/fi";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from 'react';

import toast from 'react-hot-toast';



const initialState = {
    name: "",
    email: "",
    subject: "",
    message: ""
};

function Contact(){

   const [formData , setFormData] = useState(initialState);

   


   const handleChange = (e) => {
    

    const { name, value } = e.target;

    setFormData({...formData , [name] : value});

};

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await submitContact(formData);

        toast.success(response.message);
        setFormData(initialState);

    } catch (error) {
         toast.error(error.message);
    }
};





    return(
        <section id="contact" className="contact-section">
            <div className="contact-container">
                <h1 className="contact-heading">Get In Touch</h1>
                <p className="contact-subtitle">Have a project in mind or want to discuss an opportunity? Feel free to reach out.</p>
                <div className="contact-content">
                    <div className="contact-info">
                        <h2>Let's Connect</h2>
                        <p>I'm always open to discussing new projects, opportunities and collaborations.</p>
                        <div className="contact-details">
                            <div className="email-box">
                                <div className="logo">{<MdOutlineEmail/>}</div>
                                <div className="email-info">
                                    <h3 className="logo-name">Email</h3>
                                    <a href="mailto:umar12066public@gmail.com"  target="_blank"
                                    rel="noopener noreferrer"
                                    className="links">
                                    umar12066public@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="github-box">
                                <div className="logo"><FiGithub/></div>
                                <div className="github-info">
                                    <h3 className="logo-name">GitHub</h3>
                                     <a href="https://github.com/UmarSoftDev"
                                      target="_blank"
                                        rel="noopener noreferrer"
                                        className="links"
                                     >https://github.com/UmarSoftDev
                                     </a>
                                </div>
                            </div>
                            <div className="linkedin-box">
                                <div className="logo"><FiLinkedin/></div>
                                <div className="linkedin-info">
                                    <h3 className="logo-name">LinkedIn</h3>
                                     <a href="https://www.linkedin.com/in/umar-farooq-59364726b"
                                     className="links"
                                      target="_blank"
                                        rel="noopener noreferrer"
                                     >https://www.linkedin.com/in/umar-farooq-59364726b</a>
                                </div>
                            </div>
                           
                        </div>
                    </div>
                    <div className="contact-form">
                        <form onSubmit={handleSubmit}>
                            <h2 className="form-title">Send Me a Message</h2>
                            <label htmlFor="name" className="input-name" >Name</label>
                            <input type="text" id="name" name="name" placeholder="Enter your name"  value={formData.name} onChange={handleChange}/>
                            <label htmlFor="email" className="input-name">Email</label>
                            <input type="email" id="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange}/>
                            <label htmlFor="subject" className="input-name">Subject</label>
                            <input type="text" id="subject" name="subject" placeholder="Message subject" value={formData.subject} onChange={handleChange}/>
                            <label htmlFor="message" className="input-name">Message</label>
                            <textarea
                            name="message"  
                             id="message"
                             placeholder="Write your message..."
                             value={formData.message}
                             onChange={handleChange}
                             ></textarea>
                            <button type="submit" className="submit-btn">Send Message <span><FaArrowRightLong /></span>
                            </button>
                        </form>
                    </div>
                </div>


            </div>
        </section>
    );
}


export default Contact;