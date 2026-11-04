
import { GiHamburgerMenu } from "react-icons/gi";

import { useState } from 'react';
import './navbar.css';



function NavBar() {
    const [isOpen, setIsOpen] = useState(false);


    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    }

    return (
        <nav className="navbar">
            <a href="#home" className="logo">Umar F.</a>

            <button type="button"
                className="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu">
                <GiHamburgerMenu />
            </button>



            <div className={`nav-links ${isOpen ? "active" : ""}`}>
                <ul >
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#projects">Projects</a></li>
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>


        </nav>
    );

}


export default NavBar;