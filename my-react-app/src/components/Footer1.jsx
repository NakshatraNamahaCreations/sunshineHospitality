import React from "react";
import "./Footer.css"; // Link the CSS below

const Footer1 = () => {
  return (
    <footer className="footer">
      {/* Instagram Banner */}
      <div className="instagram-banner">
        <div className="insta-images">
          <img src="/images/muziri-3.webp" alt="Room 1" />
          {/* <img src="/images/Omnia.webp" alt="Lounge" /> */}
        </div>
        <div className="insta-images">
          <img src="/images/banner2.webp" alt="Lounge" />
          {/* <img src="/images/Omnia.webp" alt="Lounge" /> */}
        </div>
        <div className="insta-center">
          <i className="fab fa-instagram fa-2x"></i>
          <h2>Follow Our Instagram</h2>
          <hr />
          <p>Make A Call</p>
          <h3>+91 970 041 419</h3>
        </div>
        <div className="insta-images">
          <img src="/images/Omnia.webp" alt="Lounge" />
          {/* <img src="/images/muziri-3.webp" alt="Spa" /> */}
        </div>
        <div className="insta-images">
          <img src="/images/images (1)/SG20.jpg" alt="Room 1" />

        </div>
      </div>

      {/* Footer Section */}
      <div className="footer-bottomfull">
        <div className="footer-bottom container" style={{ maxWidth: '1400px', minHeight: "45vh", paddingTop: "150px", paddingBottom: "50px" }}>
          <div className="footer-col logo-col">
            <h4 style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '29px',
              lineHeight: '29.7px',
              fontWeight: 600,
              letterSpacing: 'normal',
              color: '#FFFFFF'
            }}>SunShine</h4>
            <p style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '18px',
              lineHeight: '32px',
              fontWeight: 400,
              letterSpacing: 'normal'
            }}>
              Sun Shine Hospitality Management<br />
              a group of likeminded professionals<br />
              hospitality business in a unique manner <br />
              to world.
            </p>
            <div className="social-icons">
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-linkedin-in"></i>
              <i className="fab fa-behance"></i>
            </div>
          </div>

          <div className="footer-col">
            <h5 style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '29px',
              lineHeight: '29.7px',
              fontWeight: 600,
              letterSpacing: 'normal',
              color: '#FFFFFF'
            }}>Quick Links</h5>
            <ul>
              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>About company</li>
              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>Services</li>
              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>Portfolio</li>
              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>Team</li>
              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>Contact Us</li>
            </ul>
          </div>

          <div className="footer-col">
            <h5 style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '29px',
              lineHeight: '29.7px',
              fontWeight: 600,
              letterSpacing: 'normal',
              color: '#FFFFFF'
            }}>Contact Details</h5>

            <ul style={{ paddingLeft: 0, listStyle: "none" }}>
              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>
                <i className="fas fa-building me-2"></i>
                SunShine Hospitality Management <br />
                Mathikere, Bangalore, Karnataka 560054
              </li>

              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>
                <i className="fas fa-envelope me-2"></i>
                sunshmanagement@gmail.com
              </li>

              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>
                <i className="fas fa-phone me-2"></i>
                +91 8095921114
              </li>

              <li style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                fontWeight: 400,
                letterSpacing: 'normal'
              }}>
                <i className="fas fa-phone me-2"></i>
               +91 8970041419
              </li>
            </ul>
          </div>
          <div className="footer-col newsletter">
            <h5 style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '29px',
              lineHeight: '29.7px',
              fontWeight: 600,
              letterSpacing: 'normal',
              color: '#FFFFFF'
            }}>Newsletter</h5>
            <input type="email" placeholder="Enter Address" />
            <button style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '18px',
              lineHeight: '32px',
              fontWeight: 400,
              letterSpacing: 'normal'
            }}>Subscribe <i className="fas fa-angle-right"></i></button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer1;
