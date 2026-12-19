import './Skills.css';

import { motion } from "motion/react";


const containerVariants = {
    hidden: {
        opacity: 0
    },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const childVariants = {
    hidden: {
        opacity: 0,
        y: 30
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8
        }
    }
};


function Skills(){


    return (
        <section id="skills" className="skills">
            <div className="skills-container">

            <motion.h2 className="skills-title"
             initial={{opacity: 0 ,y : 30}}
                    whileInView={{opacity: 1 , y: 0}}
                    transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >Technical Skills</motion.h2>

            <motion.div className="skills-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{once: true}}            
            variants={containerVariants}
            >
                <motion.div className="skill-card"
                variants={childVariants}
                viewport={{ once: true }}
                >
                    <h3>Frontend Development</h3>
                    <ul>
                        <li>JavaScript</li>
                        <li>React.js</li>
                        <li>HTML</li>
                        <li>CSS</li>
                    </ul>
                </motion.div>
                <motion.div className="skill-card"
                variants={childVariants}
                viewport={{ once: true }}
                >
                    <h3>Backend Development</h3>
                    <ul>
                        <li>Node.js</li>
                        <li>Express.js</li>
                        <li>REST APIs</li>
                        <li>MVC</li>
                    </ul>
                </motion.div>
                <motion.div className="skill-card"
                variants={childVariants}
                viewport={{ once: true }}
                >
                    <h3>Database</h3>
                    <ul>
                        <li>MongoDB</li>
                        <li>PostgreSQL</li>
                        <li>Supabase</li>
                        <li>Mongoose</li>
                       
                    </ul>
                </motion.div>
                <motion.div className="skill-card"
                variants={childVariants}
                viewport={{ once: true }}
                >
                    <h3>DevOps & Infrastructure</h3>
                    <ul>
                        <li>Docker</li>
                        <li>Kubernetes</li>
                        <li>GitHub Actions</li>
                       
                    </ul>
                </motion.div>

                 <motion.div className="skill-card"
                variants={childVariants}
                viewport={{ once: true }}
                >
                    <h3>Others</h3>
                    <ul>
                        <li>OOPs</li>
                        <li>DSA</li>
                        <li>Solid Principles</li>
                        <li>Design Patterns</li>
                        <li>Best Practices</li>
                       
                    </ul>
                </motion.div>
                
                <motion.div className="skill-card"
                variants={childVariants}
                viewport={{ once: true }}
                >
                    <h3>Tools</h3>
                    <ul>
                        <li>Git</li>
                        <li>GitHub</li>
                        <li>Postman</li>
                       
                    </ul>
                </motion.div>
               
               
            </motion.div>
            </div>

        </section>
    );
}


export default Skills;