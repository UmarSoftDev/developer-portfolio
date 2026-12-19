import './About.css';

import { motion } from "motion/react";

function About() {
    return (
        <section id="about" className="about">
            <div className="about-container">

                <motion.h2 className="about-title"
                 initial={{opacity: 0 ,y : 30}}
                    whileInView={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 }}
                    viewport={{once: true}}
                >
                    About Me
                </motion.h2>

                <div className="about-content">
                    <motion.p
                     initial={{opacity: 0 ,y : 30}}
                    whileInView={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.2}}
                     viewport={{once: true}}
                    >
                        I'm a Full Stack Developer passionate about building modern, scalable, and user-friendly web applications. I work primarily with JavaScript and the MERN stack, developing responsive frontend interfaces and robust backend systems.
                    </motion.p>
                    <motion.p
                     initial={{opacity: 0 ,y : 30}}
                    whileInView={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.4}}
                     viewport={{once: true}}
                    >
                        I have hands-on experience working with React.js, Node.js, Express.js, MongoDB, and PostgreSQL. Beyond web development, I have explored Docker, Kubernetes, GitHub Actions, and microservices architecture to understand application deployment, automation, and scalable system design.
                    </motion.p>
                    <motion.p
                     initial={{opacity: 0 ,y : 30}}
                    whileInView={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.6}}
                     viewport={{once: true}}
                    >
                        Through academic and practical projects, I have worked on applications involving role-based authentication, REST APIs, database management, online examination systems, and real-time order tracking.
                    </motion.p>
                    <motion.p
                     initial={{opacity: 0 ,y : 30}}
                    whileInView={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.8}}
                     viewport={{once: true}}
                    >
                        I enjoy solving problems, learning new technologies, and turning ideas into practical software solutions. My goal is to continuously improve my engineering skills and contribute to building reliable software that solves real-world problems.
                    </motion.p>
                 
               
                </div>

            </div>
        </section>
    );
}



export default About;