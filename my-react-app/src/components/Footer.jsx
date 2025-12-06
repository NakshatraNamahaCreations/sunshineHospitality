import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container text-md-left">
        <div className="row">

          {/* Stay in Touch + Contact Us */}
          <div className="col-md-4 col-lg-4 col-xl-4 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold">Stay In Touch</h5>
            <p>Contact Us</p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold">Quick Link</h5>
            <ul className="list-unstyled">
              <li><a href="/about" className="text-white text-decoration-none">About</a></li>
              <li><a href="/services" className="text-white text-decoration-none">Services</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-md-4 col-lg-4 col-xl-4 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold">Contact Details</h5>
            <p>SunShine Hospitality Management</p>
            <p>Mathikere, Bangalore, Karnataka - 560054</p>
            <p>Email: <a href="mailto:sunshmanagement@gmail.com" className="text-white">sunshmanagement@gmail.com</a></p>
            <p>Phone: <a href="tel:8970041419" className="text-white">8970041419</a>, <a href="tel:8095921114" className="text-white">8095921114</a></p>
          </div>

          {/* Social Media */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold">Connect With Us</h5>
            <a href="https://www.facebook.com" className="text-white me-3 fs-5"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com" className="text-white fs-5"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        <hr className="my-3" />
        <div className="row align-items-center">
          <div className="col-md-12 text-center">
            <p className="mb-0">&copy; {new Date().getFullYear()} SunShine Hospitality. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
