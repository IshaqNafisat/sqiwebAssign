import React from 'react'
import './Line2.css'
import Carousel from 'react-bootstrap/Carousel';
import slide1 from '../assets/images/AIadsImmage.jpg'
import slide2 from '../assets/images/squStudent.jpg'


function Line2 (){
    return (
        <div className='line2-container'>
            <Carousel fade interval={3000} className="custom-carousel" indicators= {false}>
            <Carousel.Item>
                
                <div className="carousel-slide-content">
                    <img src={slide1} alt=""/>            
                </div>

            </Carousel.Item>

            <Carousel.Item>
                
                <div className="carousel-slide-content">
                    <img src={slide2} alt=""/>            
                </div>

            </Carousel.Item>
            </Carousel>

        </div>
    )
}

export default Line2