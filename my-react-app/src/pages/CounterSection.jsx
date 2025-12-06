// src/components/CounterSection.jsx

import React, { useEffect } from "react";
import CountUp from "react-countup";
import AOS from "aos";
import "aos/dist/aos.css";
import "./CounterSection.css"; // Import custom styles

const CounterSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
     <div className="counter-area py-5">
      <div className="container counter-area12" style={{ maxWidth: '1400px' }}>
        <div className="row text-center">
          <div className="col-md-3 col-sm-6 mb-4" data-aos="fade-up">
            <h2 className="counter-number">
              <CountUp end={4} duration={5} />
              <span className="plus-sign">+</span>
            </h2>
            <p className="counter-label">Restaurants & Cafés Managed</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="100">
            <h2 className="counter-number">
              <CountUp end={10} duration={5} />
              <span className="plus-sign">+</span>
            </h2>
            <p className="counter-label">Hospitality Startups Supported</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="200">
            <h2 className="counter-number">
              <CountUp end={4} duration={5} />
              <span className="plus-sign">+</span>
            </h2>
            <p className="counter-label">Years of Industry Expertise</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4" data-aos="fade-up" data-aos-delay="300">
            <h2 className="counter-number">
              <CountUp end={100} duration={5} />
              <span className="plus-sign">%</span>
            </h2>
            <p className="counter-label">Client Satisfaction Score</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterSection;
