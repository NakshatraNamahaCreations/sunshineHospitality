import React from "react";
import Slider from "react-slick";
import "./HomeSlider.css";
import banner1 from "../assets/images/banner1.webp";
import banner2 from "../assets/images/image1.jpg";
import banner3 from "../assets/images/image2.jpg";
import sliderBg from "../assets/images/hospitality1.jpg";
import moving from "../assets/images/slider-circle.webp";
import { motion } from "framer-motion";

const HomeSlider = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    cssEase: "linear",
  };

  const images = [banner1, banner2, banner3];

  return (
    <div
      className="slider-wrapper"
      style={{
        paddingTop: "150px",
        minHeight: "100vh",
        backgroundImage: `url(${sliderBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        
      }}
    >
      {/* Animated Floating Circle */}
      <motion.img
        src={moving}
        alt="Rotating Half Circle"
        className="rotating-image"
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "20px",
          height: "20px",
          zIndex: 1,
          pointerEvents: "none",
        }}
        animate={{
          rotate: [0, 90, 45, 180, 360],
          x: [0, 60, -30, 90, -50, 0],
          y: [0, -40, 80, -20, 60, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content Container */}
      <div className="container" style={{ maxWidth: "1600px" }}>
        <div className="row align-items-center" style={{ position: "relative" }}>
          {/* Left Content */}
          <div className="col-xl-3">
            <div
              className="slider-content text-white"
              style={{
                maxWidth: "500px",
                transform: "translateX(60px)",
                zIndex: 2,
              }}
            >
              <span className="sub-title" style={{ color: "white", fontSize: "18px" }}>
                <i className="fas fa-arrow-right me-2"></i> Welcome to SunShine
              </span>
              <h1
                style={{
                  fontSize: "48px",
                  fontWeight: "bold",
                  lineHeight: 1.2,
                  fontFamily: "Inter, sans-serif",
                }}
              >
                SunShine{" "}
                <motion.svg
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  viewBox="0 0 127 126"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: "80px", height: "80px", display: "inline-block" }}
                >
                  <path
                    d="M63.6 126c-1.8-59.7-3.3-61.2-63-63 59.7-1.8 61.2-3.3 63-63 1.8 59.7 3.3 61.1 63 63-59.7 1.8-61.2 3.3-63 63"
                    fill="#FFFFFF"
                  />
                </motion.svg>{" "}
                Hospitality
                <span className="italic-text" style={{ color: "white" }}>
                  {" "}
                  and Management
                </span>
              </h1>
              <a
                href="/room-grid"
                className="theme-btn mt-3"
                style={{
                  fontFamily: "Roboto, sans-serif",
                  fontSize: "20px",
                  lineHeight: "32px",
                  backgroundColor: "#C16425",
                  padding: "12px 24px",
                  display: "inline-block",
                  color: "#fff",
                  textDecoration: "none",
                  borderRadius: "5px",
                }}
              >
                Our Project <i className="fas fa-angle-right ms-2"></i>
              </a>
            </div>
          </div>

          {/* Right Image Slider */}
          <div className="col-xl-8 col-lg-8 position-relative">
            <Slider {...settings} className="home-slider">
              {images.map((imgSrc, index) => (
                <div className="slider-item" key={index}>
                  <div
                    className="slider-image"
                    style={{
                      borderRadius: "10px",
                      overflow: "hidden",
                      height: "610px",
                      width: "1165px",
                      maxWidth: "100%",
                      margin: "0 auto",
                    }}
                  >
                    <img
                      src={imgSrc}
                      alt={`Slide ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSlider;
