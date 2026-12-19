
import './Projects.css';
import projects from '../data/projects.js';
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


function Projects() {
    return (
        <section id="projects" className="projects">
            <div className="projects-container">

                <motion.h1
                    className="projects-title"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    My Projects
                </motion.h1>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >

                    {projects.map((p) => (
                        <motion.div
                            className="project-card"
                            key={p.id}
                            variants={childVariants}
                        >

                            <h3 className="project-name">
                                {p.name}
                            </h3>

                            <p className="project-category">
                                {p.category}
                            </p>

                            <p className="project-description">
                                {p.description}
                            </p>

                            <div className="technologies">
                                {p.technologies.map((tech, index) => (
                                    <span key={index}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="project-links">

                                {p.github && p.github !== "#" && (
                                    <a
                                        href={p.github}
                                        className="github-link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub
                                    </a>
                                )}

                                {p.demo && p.demo !== "#" && (
                                    <a
                                        href={p.demo}
                                        className="demo-link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Live Demo
                                    </a>
                                )}

                            </div>

                        </motion.div>
                    ))}

                </motion.div>
            </div>
        </section>
    );
}

export default Projects;
