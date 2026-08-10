import React from 'react'
import './Line3.css'
import { FaShieldAlt, FaAward, FaBookmark, FaStar } from 'react-icons/fa';


const DataEntry = [
    {
        id: 1,
        icon: FaShieldAlt,
        title: 'NBTE Accredited',
        description: 'National Board for Technical Education',
    },
    {
        id: 2,
        icon: FaAward,
        title: 'JAMB Recognized',
        description: 'Listed on JAMB Portal for ND Admissions',
    },
    {
        id: 3,
        icon: FaBookmark,
        title: 'FME Approved',
        description: 'Federal Ministry of Education Approved',
    },
    {
        id: 4,
        icon: FaStar,
        title: '4.9 Google Rating',
        description: 'Based on 150+ verified student review',
    },
];

function Line3() {
    return (
        <div className="line3-container">
            <div className="line3-wrapper">                
                {DataEntry.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <div key={item.id} className="line3-card">
                            <div className="line3-icon-box">
                                <FaShieldAlt size={20} color="#0d1b40" />
                                <IconComponent className="line3-icon" size={24} />
                            </div>
                            <div className="line3-text-content">
                                <h4 className="line3-title">{item.title}</h4>
                                <p className="line3-description">{item.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default Line3


