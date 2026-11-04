import './Skills.css';


function Skills(){


    return (
        <section id="skills" className="skills">
            <div className="skills-container">

            <h2 className="skills-title">Technical Skills</h2>
            <div className="skills-grid">
                <div className="skill-card">
                    <h3>Frontend Development</h3>
                    <ul>
                        <li>JavaScript</li>
                        <li>React.js</li>
                        <li>HTML</li>
                        <li>CSS</li>
                    </ul>
                </div>
                <div className="skill-card">
                    <h3>Backend Development</h3>
                    <ul>
                        <li>Node.js</li>
                        <li>Express.js</li>
                        <li>REST APIs</li>
                        <li>MVC</li>
                    </ul>
                </div>
                <div className="skill-card">
                    <h3>Database</h3>
                    <ul>
                        <li>MongoDB</li>
                        <li>PostgreSQL</li>
                        <li>Supabase</li>
                        <li>Mongoose</li>
                       
                    </ul>
                </div>
                <div className="skill-card">
                    <h3>DevOps & Infrastructure</h3>
                    <ul>
                        <li>Docker</li>
                        <li>Kubernetes</li>
                        <li>GitHub Actions</li>
                       
                    </ul>
                </div>
                <div className="skill-card">
                    <h3>Tools</h3>
                    <ul>
                        <li>Git</li>
                        <li>GitHub</li>
                        <li>Postman</li>
                       
                    </ul>
                </div>
               
            </div>
            </div>

        </section>
    );
}


export default Skills;