import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


import 'aos/dist/aos.css';

import "./Home.css";

const PortfolioSection = () => {
  const slides = [
    {
      title: "Wellness Retreat Experience Website",
      desc: "Elegant interiors, serene ambiance, and 5-star service.",
      description: "Developed a serene and user-friendly website for a wellness retreat, showcasing services, experiences, and mindfulness programs.",
      image: "/images/Omnia.webp",
      button: "Explore Now",
      points: [
        "Immersive imagery and calming animations",
        "Daily schedule and program booking",
        "Integration with wellness blog and testimonials"
      ],
    },
    {
      title: "Heritage Hotel Showcase Portal",
      desc: "Bespoke coffee corners designed for comfort and style.",
      description: "Created an elegant online portal to highlight the legacy, architecture, and stories of a heritage hotel chain.",
      image: "/images/muziri-3.webp",
      points: [
        "Immersive imagery and calming animations",
        "Daily schedule and program booking",
        "Integration with wellness blog and testimonials"
      ],
      button: "See More"
    },
    {
      title: "Restaurant Chain Digital Menu App",
      desc: "Functional yet luxurious — ideal for professionals.",
      description: "Built a web-based digital menu system for a chain of restaurants, optimized for mobile/tablets.",
      image: "/images/banner3.webp",
      points: [
        "Immersive imagery and calming animations",
        "Daily schedule and program booking",
        "Integration with wellness blog and testimonials"
      ],
      button: "Get Quote"
    },
  ];

 
   useEffect(() => {
     AOS.init({ duration: 1000 });
   }, []);
 
   useEffect(() => {
     const elements = document.querySelectorAll(".portfolio-card");
     elements.forEach((el, i) => {
       el.style.animationDelay = `${i * 0.2}s`;
       el.classList.add("fade-in-up");
     });
   }, []);  

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
<div className="my-custom-slider">
          <Slider {...settings}>
            {slides.map((slide, index) => (
              <div key={index}>
                <div className="slide-content">
                  <div className="slide-image">
                    <img src={slide.image} alt={slide.title} />
                  </div>
                  <div className="slide-text">
                    <h2 style={{ fontSize: '32px' }}>{slide.title}</h2>

                    <p
                      style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: '18px',
                        lineHeight: '32px',
                        color: '#6c757d',
                        marginBottom: '16px',
                      }}
                    >
                      {slide.description}
                    </p>

                    {slide.points && (
                      <ul style={{ paddingLeft: '20px', marginBottom: '16px' }}>
                        {slide.points.map((point, i) => (
                          <li
                            key={i}
                            style={{
                              fontSize: '16px',
                              lineHeight: '28px',
                              color: '#495057',
                              marginBottom: '8px',
                              fontSize: '18px', fontFamily: 'Roboto, sans-serif',
                              lineHeight: '22px',
                              color: '#6c757d'
                            }}

                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}

                    <button
                      style={{
                        backgroundColor: '#d15c00',
                        color: 'white',
                        fontSize: '16px',
                        padding: '12px 30px',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s ease',
                      }}
                      onMouseOver={(e) => (e.target.style.backgroundColor = '#a04b18')}
                      onMouseOut={(e) => (e.target.style.backgroundColor = '#d15c00')}

                    >{slide.button}</button>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
     

  );
};

export default PortfolioSection;
