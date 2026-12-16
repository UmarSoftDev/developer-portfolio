
import './Hero.css';



function Hero() {

    return (
        <section id="home"className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">Hello, I'm <span>Umar Farooq</span></h1>
                    <h2 className="hero-subtitle">Full Stack Developer</h2>
                    <p className="hero-paragraph">I’m a passionate Full Stack Developer focused on building modern, scalable, and user-friendly web applications with the MERN & PERN stack.</p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">View Projects</button>
                    
                            <a className="btn btn-secondary" href="/Umar_Resume.pdf" download>
                             Download CV
                            </a>
                        
                    </div>
                </div>
                <div className="hero-image">
                    <img src="/images/profile2.jpg" alt="Umar Farooq - Full Stack Developer" />
                </div>
            </div>

        </section>
    );
}


export default Hero;
