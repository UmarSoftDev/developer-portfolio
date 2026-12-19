
import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineClose } from "react-icons/md";

import {  useState , useEffect } from 'react';
import './navbar.css';



function NavBar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection , setActiveSection] = useState("home");

    

   useEffect(() => {

    const observedSections = new Set();

    // 1. Intersection Observer
    const observer = new IntersectionObserver((entries) => {

        const visibleSections = entries.filter(
            entry => entry.isIntersecting
        );

      

        if (visibleSections.length > 0) {

            const activeEntry = visibleSections.reduce((closest, entry) => {

                const currentDistance = Math.abs(
                    entry.boundingClientRect.top - window.innerHeight / 2
                );

                const closestDistance = Math.abs(
                    closest.boundingClientRect.top - window.innerHeight / 2
                );

                return currentDistance < closestDistance ? entry : closest;

            });

            setActiveSection(activeEntry.target.id);
        }

    }, {
        threshold: 0.5
    });


    // 2. Function to observe sections
    const observeSections = () => {

        const sections = document.querySelectorAll("section[id]");

       

        sections.forEach((section) => {

            if (!observedSections.has(section)) {

                observer.observe(section);

                observedSections.add(section);

            }

        });

    };


    // Initially observe available sections
    observeSections();


    // 3. Mutation Observer
    const mutationObserver = new MutationObserver(() => {

        observeSections();

    });


    mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });


    // 4. Cleanup
    return () => {

        observer.disconnect();

        mutationObserver.disconnect();

        observedSections.clear();

    };

}, []);


    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    }

    return (
        <nav className="navbar">
            <a href="#home" className="logo">Umar F.</a>

            <button 
                type="button"
                className="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu">
                    {isOpen ? <MdOutlineClose/>: <GiHamburgerMenu />}
                
            </button>



            <div className={`nav-links ${isOpen ? "active" : ""}`}>
                <ul >
                    <li><a href="#home"
                     className={activeSection === "home" ? "active" : ""}
                    >Home
                    </a>
                    </li>
                    <li><a href="#about"
                     className={activeSection === "about" ? "active" : ""}
                    >About
                    </a></li>
                    <li><a href="#skills"
                     className={activeSection === "skills" ? "active" : ""}
                    >Skills</a></li>
                    <li><a href="#projects"
                     className={activeSection === "projects" ? "active" : ""}
                    >Projects</a></li>
                    <li><a href="#experience"
                     className={activeSection === "experience" ? "active" : ""}
                    >Experience</a></li>
                    <li><a href="#contact"
                     className={activeSection === "contact" ? "active" : ""}
                    >Contact</a></li>
                </ul>
            </div>


        </nav>
    );

}


export default NavBar;