import React from 'react';
import './Line4.css';
import photo1 from '../assets/images/college1.jpg';
import photo2 from '../assets/images/college2.jpg';
import photo3 from '../assets/images/college3.jpg';

function Line4() {
    const cardEnter = [
        {
            id: 1,
            image: photo1,
            title: "National Diploma (ND)",
            description: "The National Diploma (ND) offered at SQI College of ICT is a 2 year approved academic program of the National Board for Technical Education (NBTE), Federal Ministry of Education (FME) and listed on JAMB.",
            link: "#",
        },
        {
            id: 2,
            image: photo2,
            title: "Professional Diploma Certificate",
            description: "The Professional Certificate Program is 1 year practical training with wide range of edge-cutting IT certification courses offered in SQI College of ICT to people who want to advance their career.",
            link: "#",
        },
        {
            id: 3,
            image: photo3,
            title: "Certificate Program",
            description: "The Certificate Program is a short-term training, 2 weeks to 6 months with a wide range of edge-cutting IT certification courses offered in SQI College of ICT to people who want to advance their careers.",
            link: "#",
        },
    ];

    const cardNext = [
        {
            id: 1,
            name: "NATIONAL DIPLOMA COURSES",
            duration: "Duration: 2 Years",
            certificate: "Certificate: Both National Diploma and Professional Diploma.",
            skill: "Skills: Academic Institution recognized skills and In-demand professional skills.",
            entryReq: "Entry Requirements: 100 min in JAMB, 5 Credits in O-Level and Your passion",
            requireHardware: "Required Hardware: (usually Laptop)",
            directEntry: "Direct Entry: Yes (Any University)",
            transcript: "Transcript & Internship: Yes",
            access: "Access to Alumni Network and Opportunities: Yes.",
        },
        {
            id: 2,
            name: "PROFESSIONAL DIPLOMA COURSES",
            duration: "Duration: 12 Months Courses",
            certificate: "Certificate: Professional Diploma",
            skill: "Skills: In-demand professional skills.",
            entryReq: "Entry Requirements: Your passion",
            requireHardware: "Required Hardware: (usually Laptop)",
            transcript: "Transcript & Internship: Yes",
            access: "Access to Alumni Network and Opportunities: Yes.",
            credit: "Credit Transfer: Access to Credit Unit for Universities",
        },
        {
            id: 3,
            name: "CERTIFICATE PROGRAM",
            duration: "Duration: 2 weeks to 10 months",
            certificate: "Certificate: Certificate Program",
            skill: "Skills: In-demand professional skills.",
            entryReq: "Entry Requirements: Your passion",
            requireHardware: "Required Hardware: (usually Laptop)",
            transcript: "Transcript & Internship: No",
            access: "Access to Alumni Network and Opportunities: Yes.",
        },
    ];

    // Helper function correctly scoped
    const formatted = (text) => {
        if (!text) return null;
        if (text.includes(':')) {
            const [label, ...value] = text.split(':');
            return (
                <p className="detail-item">
                    <strong>{label.trim()}:</strong> {value.join(':').trim()}
                </p>
            );
        }
        return <p className="detail-item">{text}</p>;
    };

    return (
        <div>
            {/* Top Section */}
            <section className="line4-container">
                <h2 className="line4-heading">Start here. Change the world.</h2>

                <div className="line4-grid">
                    {cardEnter.map((card) => (
                        <div key={card.id} className="line4-card">
                            <div className="image-wrapper">
                                <img src={card.image} alt={card.title} className="card-image" />
                            </div>

                            <div className="card-content">
                                <h3 className="card-title">{card.title}</h3>
                                <p className="card-description">{card.description}</p>
                                <a href={card.link} className="card-link">
                                    Learn More
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Bottom Section */}
            <section className="courses-details-container">
                <div className="courses-grid">
                    {cardNext.map((card) => (
                        <div key={card.id} className="course-card">
                            <h3 className="course-title">{card.name}</h3>

                            <div className="details-list">
                                {formatted(card.duration)}
                                {formatted(card.certificate)}
                                {formatted(card.skill)}
                                {formatted(card.entryReq)}
                                {formatted(card.requireHardware)}
                                {formatted(card.directEntry)}
                                {formatted(card.transcript)}
                                {formatted(card.access)}
                                {formatted(card.credit)}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Line4;