
import './Hero.css';

import { motion } from "motion/react";



const handleClick = () => {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
};



function Hero() {


    return (
        <section id="home"className="hero">
            <div className="hero-container">
                <div className="hero-content">
                   <motion.h1 className="hero-title"
                   initial={{opacity: 0, y : 30}}
                    animate={{ opacity: 1 , y: 0}}
                    transition={{ duration: 1 }}
                   >
                     Hello, I'm <span>Umar Farooq</span></motion.h1>
                    <motion.h2 className="hero-subtitle"
                    initial={{opacity: 0 ,y : 30}}
                    animate={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.3}}
                    
                    >Full Stack Developer</motion.h2>
                    <motion.p className="hero-paragraph"
                     initial={{opacity: 0 ,y : 30}}
                    animate={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.6}}
                    >I’m a passionate Full Stack Developer focused on building modern, scalable, and user-friendly web applications with the MERN & PERN stack.</motion.p>

                    <motion.div className="hero-buttons"
                     initial={{opacity: 0 ,y : 30}}
                    animate={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 , delay: 0.9}}
                    >
                        <button className="btn btn-primary" onClick={handleClick}>View Projects</button>
                    
                            <a className="btn btn-secondary" href="/Umar_Resume.pdf" download>
                             Download CV
                            </a>
                        
                    </motion.div>
                </div>
                <div className="hero-image">
                    <motion.img src="/images/profile2.jpg" alt="Umar Farooq - Full Stack Developer"
                    initial={{opacity: 0 , x:50}}
                    animate={{opacity: 1 , x: 0}}
                    transition={{duration: 0.8 , delay: 1}}
                     />

                </div>
            </div>

        </section>
    );
}


export default Hero;
