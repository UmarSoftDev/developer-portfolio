
import "./Experience.css";
import experience_data from '../data/experience';
import { motion } from "motion/react";


const containerVariants = {
    hidden: {},
    visible: {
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


function Experience(){

    return (
        <section id="experience" className="ex-section">
            <div className="ex-container">

                <motion.h1
                    className="ex-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    Experience
                </motion.h1>

                <motion.p
                    className="ex-discription"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    My Practical Development Journey
                </motion.p>

                <motion.div
                    className="ex-cards"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {
                        experience_data.map(data => {
                            return (
                                <motion.div
                                    className="ex-card"
                                    key={data.id}
                                    variants={childVariants}
                                >

                                    <span className={`ex-category ${
                                        data.ex_category === "Personal Projects"
                                        ? "personal-projects"
                                        : "academic-projects"
                                    }`}>
                                        {data.ex_category}
                                    </span>

                                    <h3 className="ex-heading">
                                        {data.ex_heading}
                                    </h3>

                                    <p className="ex_heading_disc">
                                        {data.ex_heading_disc}
                                    </p>

                                    <p className="ex_para">
                                        {data.ex_para}
                                    </p>

                                    <div className="ex-technologies">
                                        {data.technologies.map((tech, index) => (
                                            <span key={index}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                </motion.div>
                            );
                        })
                    }
                </motion.div>

            </div>
        </section>
    );
}

export default Experience;
