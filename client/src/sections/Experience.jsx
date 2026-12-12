
import "./Experience.css";
import experience_data from '../data/experience'

console.log(experience_data);

function Experience(){

    return (
        <section id="experience" className="ex-section">
            <div className="ex-container">
                <h1 className="ex-title">Experience</h1>
                <p className="ex-discription">My Practical Development Journey</p>
                <div className="ex-cards">
                    {
                    experience_data.map(data =>{
                       return <div className="ex-card" key={data.id}>
                        <span className={`ex-category ${ data.ex_category === "Personal Projects"
                         ? "personal-projects"
                         : "academic-projects"}`}>
                        {data.ex_category}
                        </span>
                        <h3 className="ex-heading">{data.ex_heading}</h3>
                        <p className="ex_heading_disc">
                        {data.ex_heading_disc}</p>
                        <p className="ex_para">{data.ex_para}</p>
                        <div className="ex-technologies">
                                {data.technologies.map((tech, index) => (
                                    <span key={index}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                       </div>
                    })
                    }
                </div>
            </div>
        </section>
    );
}


export default Experience;