
import './Projects.css';
import projects from '../data/projects.js';

function Projects() {
    return (
        <section id="projects" className="projects">
            <div className="projects-container">

                <h1 className="projects-title">My Projects</h1>

                <div className="projects-grid">

                    {projects.map((p) => (
                        <div className="project-card" key={p.id}>

                            <h3 className="project-name">
                                {p.name}
                            </h3>

                            <p className="project-category">{p.category}</p>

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

                        

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default Projects;
