
import './Contact.css';

import submitContact from '../services/contactServices';

import { MdOutlineEmail } from "react-icons/md";
import { FiGithub } from "react-icons/fi";
import { FiLinkedin } from "react-icons/fi";
import { FaArrowRightLong } from "react-icons/fa6";
import { useState } from 'react';

import toast from 'react-hot-toast';
import Loader from '../components/Loader';

import { motion } from "motion/react";


const initialState = {
    name: "",
    email: "",
    subject: "",
    message: ""
};


function Contact(){

   const [formData, setFormData] = useState(initialState);
   const [isLoading, setIsLoading] = useState(false);


   const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({...formData, [name]: value});

   };


   const handleSubmit = async (e) => {
        e.preventDefault();

        setIsLoading(true);

        try {
            const response = await submitContact(formData);

            toast.success(response.message);
            setFormData(initialState);

        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
   };


    return(
        <section id="contact" className="contact-section">
            <div className="contact-container">

                <motion.h1
                    className="contact-heading"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    Get In Touch
                </motion.h1>

                <motion.p
                    className="contact-subtitle"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    Have a project in mind or want to discuss an opportunity? Feel free to reach out.
                </motion.p>


                <div className="contact-content">

                    {/* Left Side */}

                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        viewport={{ once: true }}
                    >

                        <h2>Let's Connect</h2>

                        <p>
                            I'm always open to discussing new projects, opportunities and collaborations.
                        </p>

                        <div className="contact-details">

                            <div className="email-box">
                                <div className="logo"><MdOutlineEmail/></div>
                                <div className="email-info">
                                    <h3 className="logo-name">Email</h3>
                                    <a
                                        href="mailto:umar12066public@gmail.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="links"
                                    >
                                        umar12066public@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="github-box">
                                <div className="logo"><FiGithub/></div>
                                <div className="github-info">
                                    <h3 className="logo-name">GitHub</h3>
                                    <a
                                        href="https://github.com/UmarSoftDev"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="links"
                                    >
                                        https://github.com/UmarSoftDev
                                    </a>
                                </div>
                            </div>

                            <div className="linkedin-box">
                                <div className="logo"><FiLinkedin/></div>
                                <div className="linkedin-info">
                                    <h3 className="logo-name">LinkedIn</h3>
                                    <a
                                        href="https://www.linkedin.com/in/umar-farooq-59364726b"
                                        className="links"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        https://www.linkedin.com/in/umar-farooq-59364726b
                                    </a>
                                </div>
                            </div>

                        </div>
                    </motion.div>


                    {/* Right Side */}

                    <motion.div
                        className="contact-form"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                    >

                        <form onSubmit={handleSubmit}>

                            <h2 className="form-title">Send Me a Message</h2>

                            <label htmlFor="name" className="input-name">Name</label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                            />

                            <label htmlFor="email" className="input-name">Email</label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                            />

                            <label htmlFor="subject" className="input-name">Subject</label>

                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="Message subject"
                                value={formData.subject}
                                onChange={handleChange}
                            />

                            <label htmlFor="message" className="input-name">Message</label>

                            <textarea
                                name="message"
                                id="message"
                                placeholder="Write your message..."
                                value={formData.message}
                                onChange={handleChange}
                            />

                            <button type="submit" className="submit-btn" disabled={isLoading}>

                                {(!isLoading) ? (
                                    <>
                                        Send Message <span><FaArrowRightLong /></span>
                                    </>
                                ) : (
                                    <Loader/>
                                )}

                            </button>

                        </form>

                    </motion.div>

                </div>

            </div>
        </section>
    );
}


export default Contact;
