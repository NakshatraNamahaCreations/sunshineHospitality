import React from "react";
import "./AboutUs.css";
import "./ContactUs.css"

import Footer1 from "../components/Footer1";




function ContactUs() {
    return (
        <>
            <section class="about-section d-flex align-items-center justify-content-center text-center" >
                <div class="overlay w-100 h-100 d-flex flex-column justify-content-center align-items-center">
                    <h1 class="text-white display-4 fw-bold cormorant-font">Contact Us</h1>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb justify-content-center">
                            <li class="breadcrumb-item">
                                <a href="/" class="text-warning text-decoration-none">Home</a>
                            </li>
                            <li class="breadcrumb-item active text-white" aria-current="page">
                             Contact Us
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>


            <section class="about-company-section" style={{ minHeight: "75vh", paddingTop: "120px", paddingBottom: "50px" }}>
                <div class="container" style={{ maxWidth: '1400px' }}>
                    <div class="row mb-5">

 <div className="contact-wrapper container my-5">
      <div className="row">
        {/* Left Contact Info */}
        <div className="col-md-6 contact-left">
          <h6 className="section-label">Contact Us</h6>
          <h2 className="heading">
            Need Any Consultations to <br /> Booked your Seat
          </h2>

          <div className="info-block">
            <i className="fas fa-map-marker-alt icon" />
            <div>
              <h5>Locations</h5>
              <p>SunShine Hospitality management Mathikere Bangalore Karnataka 560054</p>
            </div>
          </div>

          <div className="info-block">
            <i className="fas fa-envelope icon" />
            <div>
              <h5>Email Address</h5>
              <p>sunshmanagement@gmail.com</p>
            </div>
          </div>

          <div className="info-block">
            <i className="fas fa-phone-alt icon" />
            <div>
              <h5>Make A Call</h5>
              <p>8095921114</p>
                <p>8970041419</p>
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="col-md-6 contact-form-box">
          <h3 className="form-title">Send Us Message</h3>
          <p className="form-subtitle">
            Your email address will not be published. Required fields are marked *
          </p>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Full name" required />
              <input type="tel" placeholder="Phone" required />
            </div>
            <div className="form-row">
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Subject" />
            </div>
            <textarea placeholder="Message" rows="5"></textarea>
            <button type="submit" >
              Send Message <i className="fas fa-arrow-right ms-2"></i>
            </button>
          </form>
        </div>
      </div>
    </div>

                </div>
                </div>
            </section>
<div className="map-container" style={{ marginTop: '40px' }}>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.062971042495!2d77.56049961482122!3d13.03015771738456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3dbdb9fa84df%3A0x9b998f3e6bda901a!2sMathikere%2C%20Bengaluru%2C%20Karnataka%20560054!5e0!3m2!1sen!2sin!4v1628172827012!5m2!1sen!2sin"
    width="100%"
    height="600"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="SunShine Hospitality Map"
  ></iframe>
</div>

             
    {/* 
                <CounterSection /> */}


            <Footer1 />
        </>


    );
}

export default ContactUs;
