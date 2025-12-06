import React, { useRef } from 'react';
import './AboutUs.css';
import { motion, useInView } from 'framer-motion';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Partner logos
const partners = [
  { src: '/images/clients/icon1.png', alt: "Venwiz" },
  { src: '/images/clients/icon2.png', alt: "GSK" },
  { src: '/images/clients/villamaati.png', alt: "CogniSaaS" },
  { src: '/images/clients/whitegarden.png', alt: "Accenture" },
  { src: '/images/clients/yedurewaynad.png', alt: "3M" },
    { src: '/images/clients/logo1.webp', alt: "Accenture" },
  { src: '/images/clients/logo-1.webp', alt: "3M" },
    { src: '/images/clients/eofl_logo1.webp', alt: "3M" },
        { src: '/images/clients/Logo.png', alt: "3M" },

];

const BrandsImages = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const clientLogos = [
    { src: '/images/clients/icon1.png', alt: "Venwiz" },
    { src: '/images/clients/icon2.png', alt: "GSK" },
    { src: '/images/clients/villamaati.png', alt: "CogniSaaS" },
    { src: '/images/clients/whitegarden.png', alt: "Accenture" },
    { src: '/images/clients/yedurewaynad.png', alt: "3M" },
  ];

  // Optional: Repeat logos to improve infinite effect
  const loopedPartners = [...partners, ...partners];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 5000, // Controls how fast it scrolls
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    slidesToShow: 6,
    slidesToScroll: 1,
    pauseOnHover: false,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <>
      <section className="bg-light" style={{ minHeight: "55vh", paddingTop: "120px", paddingBottom: "50px" }}>
        <h2
          className="mb-3"
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '42px',
            fontWeight: '600',
            color: '#000',
            textAlign: "center"
          }}
        >
          Growth Opportunities
        </h2>
        <p
          style={{
            fontSize: '17px',
            color: '#5f5f5f',
            marginBottom: '30px',
            lineHeight: '1.7',
            textAlign: "center"
          }}
        >
          We focus on driving sustainable business growth, ensuring that as your operations expand, your brand visibility, revenue, and overall success grow alongside us.
        </p>
        {/* <div className="row">
          {clientLogos.map((logo, index) => (
            <div key={index} className="col-6 col-md-3 d-flex justify-content-center mb-4">
              <div className="logo-card bg-white border rounded d-flex align-items-center justify-content-center" style={{ height: "100px", width: "100%" }}>
                <img src={logo.src} alt={logo.alt} className="img-fluid" style={{ maxHeight: "70px", objectFit: "contain" }} />
              </div>
            </div>
          ))}
        </div> */}

        {/* Slick Logo Slider */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="partner-slider"
        >
          <Slider {...settings}>
            {loopedPartners.map(({ src, alt }, idx) => (
              <div key={idx} className="d-flex justify-content-center px-2">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="d-flex align-items-center justify-content-center border rounded bg-white"
                  style={{ height: "100px", maxWidth: "100%" }}
                >
                  <img
                    src={src}
                    alt={alt}
                    className="img-fluid"
                    style={{ maxHeight: "70px",paddingLeft:"0px", objectFit: "contain" }}
                  />
                </motion.div>


              </div>
            ))}
          </Slider>
        </motion.div>
      </section>
    </>
  );
};

export default BrandsImages;
