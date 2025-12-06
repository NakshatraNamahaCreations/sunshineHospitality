import React from "react";
import Slider from "react-slick";
import "./HomeSlider.css";
import banner1 from "../assets/images/MAHARSHEXTRAS40.jpg";
import banner2 from "../assets/images/SG7.jpg";
import banner3 from "../assets/images/SG8.jpg";
import banner4 from "../assets/images/SG10.jpg";
import banner5 from "../assets/images/MAHARSH7.jpg";
import sliderBg from "../assets/images/hospitality1.jpg";
import moving from "../assets/images/slider-circle.webp";
import { motion } from "framer-motion";

const HomeSlider1 = () => {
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

  const images = [ banner2, banner3, banner5 , banner4, banner1];

  return (
    <div
      className="slider-wrapper"
      style={{
        position: "relative",
        paddingTop: "150px",
        minHeight: "100vh",
        backgroundImage: `url(${sliderBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.2)", // Darkness
          backdropFilter: "blur(8px)",          // Blur
          WebkitBackdropFilter: "blur(12px)",    // Safari support
          zIndex: 0,
        }}
      ></div>
      {/* Floating Animated Circle */}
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

      {/* Content + Image Layout */}
      <div className="container-fluid px-5">
        <div className="row justify-content-end align-items-center position-relative">

          {/* Left Content */}
          <div
            className="col-xl-4 col-lg-5"
            style={{
              zIndex: 2,
              marginRight: "-60px", // This creates the overlap on the image
            }}
          >
            <div
              className="slider-content text-white p-4"
              style={{

                borderRadius: "10px",
              }}
            >
              <span className="sub-title" style={{ color: "white", fontSize: "18px" }}>
                <i className="fas fa-arrow-right me-2"></i> Welcome to SunShine
              </span>
              <h1
                style={{
                  fontSize: "65px",
                  fontWeight: "bold",
                  lineHeight: 1.3,
                  fontFamily: '"Cormorant Garamond", serif'
                }}
              >
                SunShine{" "}
                <motion.svg
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  viewBox="0 0 127 126"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ width: "60px", height: "60px", display: "inline-block" }}
                >
                  <path
                    d="M63.6 126c-1.8-59.7-3.3-61.2-63-63 59.7-1.8 61.2-3.3 63-63 1.8 59.7 3.3 61.1 63 63-59.7 1.8-61.2 3.3-63 63"
                    fill="#FFFFFF"
                  />
                </motion.svg>{" "}
                Hospitality
                <span style={{ color: "white", fontStyle: "italic" }}> Management</span>
              </h1>

            </div>
          </div>

          {/* Right Image Slider */}
          <div className="col-xl-8 col-lg-8">
            <Slider {...settings} className="home-slider">
              {images.map((imgSrc, index) => (
                <div className="slider-item" key={index}>
                  <div
                    className="slider-image"
                    style={{
                      // borderRadius: "10px",
                      overflow: "hidden",
                      minHeight: "300px",
                      height: "min(65vh, 550px)", // adapt to viewport

                      width: "100%",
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

export default HomeSlider1;
