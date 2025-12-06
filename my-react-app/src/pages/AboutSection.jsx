import React from "react";
import "./AboutSection.css"; // optional external styling
import about1 from "../assets/images/image1.jpg";
import about2 from "../assets/images/image2.jpg";
import nnnn from "../assets/images/right-arrow.png";
// import iconCircle from "../assets/images/icon-circle.png"; 
import { FaPlay } from "react-icons/fa";
import { FaHotel } from "react-icons/fa6"; // example icon
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const AboutSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-light" style={{ minHeight: "75vh", paddingTop: "120px", paddingBottom: "50px" }}>
      <div className="container py-16" style={{ maxWidth: '1400px' }}>
        <div className="row gy-5 align-items-start">

          {/* Left Column */}
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <div
              style={{
                position: 'relative',
                width: 'fit-content',
              }}
            >
              <img
                src="/images/images (1)/SG8.jpg"
                alt="Main"
                style={{
                  width: '380px',
                  height: "350px",
                  borderRadius: '10px',
                  border: '4px solid white',
                  transform: 'rotate(-2deg)',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.25)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(-2deg)')}
              />

              <img
                src="/images/images (1)/SG9.jpg"
                alt="Overlay"
                style={{
                  width: '330px',
                  position: 'absolute',
                  bottom: '-200px',
                  right: '-150px',
                  transform: 'rotate(3deg)',
                  border: '4px solid white',
                  borderRadius: '10px',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.25)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(0deg) scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(3deg)')}
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
            <div className="mb-3 text-uppercase fw-semibold small" style={{ color: '#a04b18', fontSize: '18px' }}>
              About Sunshine
            </div>

            <h2
              className="mb-3"
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '42px',
                fontWeight: '600',
                color: '#000',
              }}
            >
              Your Trusted Partner in Hotels, <br /> Cafés & Restaurant Excellence
            </h2>

            <p
              style={{
                fontSize: '17px',
                color: '#5f5f5f',
                marginBottom: '30px',
                lineHeight: '1.7',
              }}
            >
              We at Sunshine Hospitality Management
              is a group of like-minded professionals,
              with a shared passion for hospitality,
              food & Health that fuels emotional
              positivity as well as physical wellbeing.
              We deliver two major business lines with
              an innovative concept where we
              introduce your hospitality business in a
              unique manner to world.
            </p>

            {/* Features Box */}
            <div
              style={{
                backgroundColor: '#f7f4f2',
                borderRadius: '8px',
                padding: '30px',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '40px',
                flexWrap: 'wrap',
                gap: '20px'
              }}
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                  <img
                    src="/images/right-arrow.png"
                    alt="arrow icon"
                    style={{
                      width: "20px",
                      marginRight: "12px",
                      marginTop: "5px",
                      display: "inline-block"
                    }}
                  />
                  <strong style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '20px' }}>
                    Passion-Driven Excellence with Proven Results
                  </strong>
                </div>
                <p style={{ fontSize: '15px', color: '#777', marginLeft: '30px' }}>
                  With a strong focus on wellness, food, and service quality, our team crafts emotionally enriching spaces. Our diverse portfolio of cafés, luxury villas, and resorts across Karnataka reflects our dedication to delivering exceptional hospitality experiences.
                </p>
              </div>
              <div data-aos="fade-up" data-aos-delay="400">
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                  <img
                    src={nnnn}
                    alt="arrow icon"
                    style={{
                      width: "20px",
                      marginRight: "12px",
                      marginTop: "5px",
                      display: "inline-block"
                    }}
                  />
                  <strong style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '20px' }}>
                    Complete Hospitality Setup & Growth Management
                  </strong>
                </div>
                <p style={{ fontSize: '15px', color: '#777', marginLeft: '30px' }}>
                  From conceptualizing and setting up cafés, villas, and resorts to operational excellence and guest experience, we offer end-to-end solutions. We also provide strategic investment and growth opportunities to scale your hospitality venture.
                </p>
              </div>
              <a href="/contact" className="theme-btn">
                Read More <i className="fas fa-arrow-right ms-2"></i>
              </a>
            </div>

            {/* Author Section */}

          </div>

        </div>
      </div>
    </section>

  );
};

export default AboutSection;
