
import React, { useState } from 'react'
import logo from "../assets/images/sqiImage.jpg"
import "./Navbar.css" 

const dropdownList = {
    About: ['Who We Are', 'Our Team', 'Mission & Vision'],
    Programmes: ['Undergraduate', 'Postgraduate', 'Short Courses'],
    Admissions: ['How to Apply', 'Requirements', 'Fees'],
    'E-Portal': ['Student Portal', 'Staff Portal', 'Alumni Portal'],
};



const Navbar = () => {

        const [navList, setNavList] = useState(null);

        const hoverList = (list) => {
            if (navList === list) {
                setNavList(null);
            } else {
                setNavList(list);
            }
        };
    

    return (
        <nav>
            <nav className="navbar">
                <div className="navbar-logo">
                    <img src={logo} alt="SQI Logo" />
                </div>

                <ul className="navbar-links">                    
                    {Object.entries(dropdownList).map(([list, items]) => (
                        <li
                            key={list}
                            className="navbar-item has-dropdown"
                            onMouseEnter={() => setNavList(list)}
                            onMouseLeave={() => setNavList(null)}
                        >
                            <button
                                className="navbar-link"
                                onClick={() => hoverList(list)}
                            >
                                {list} <span className="caret">▾</span>
                            </button>

                            {navList === list && (
                                <ul className="dropdown-menu">
                                    {items.map((item) => (
                                        <li key={item}>
                                            <a href="#">{item}</a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}

                    <li className="navbar-item">
                        <a href="#" className="navbar-link">SQI Scholarship</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">News</a>
                    </li>
                    <li className="navbar-item">
                        <a href="#" className="navbar-link">Contact</a>
                    </li>
                </ul>
            </nav>
        </nav>
    )
}

export default Navbar






