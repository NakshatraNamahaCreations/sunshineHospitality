import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/SSHM_LOGO_PNG.png";
import "./Navbar.css";

const Navbar = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [portfolioDropdown, setPortfolioDropdown] = useState(false);
  const [dropdownTimer, setDropdownTimer] = useState(null);

  const handleTogglePopup = () => {
    setShowPopup(!showPopup);
  };

  const togglePortfolioDropdown = () => {
    if (!portfolioDropdown) {
      setPortfolioDropdown(true);

      // Clear any existing timer
      if (dropdownTimer) {
        clearTimeout(dropdownTimer);
      }

      // Set a timer to auto-close after 3 seconds
      const timer = setTimeout(() => {
        setPortfolioDropdown(false);
      }, 3000);

      setDropdownTimer(timer);
    } else {
      // Manual close resets timer
      setPortfolioDropdown(false);
      clearTimeout(dropdownTimer);
    }
  };

  useEffect(() => {
    // Cleanup timer on component unmount
    return () => {
      if (dropdownTimer) {
        clearTimeout(dropdownTimer);
      }
    };
  }, [dropdownTimer]);

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top" style={{ height: "110px", fontFamily: 'Roboto, sans-serif' }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* Logo */}
        <div className="d-flex align-items-center" style={{ height: "150px", paddingTop: "10px" }}>
          <img
            src={logo}
            alt="Logo"
            style={{ height: "100%", paddingLeft: "50px", objectFit: "contain" }}
            className="me-2"
          />
        </div>

        {/* Center Nav */}
        <div className="d-none d-md-flex mx-auto">
          <ul className="navbar-nav d-flex flex-row">
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/about-us">About Us</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" to="/service">Services</Link>
            </li>

            {/* Portfolio Dropdown */}
            <li className="nav-item dropdown mx-3 position-relative">
              <span
                className="nav-link dropdown-toggle"
                onClick={togglePortfolioDropdown}
                style={{ cursor: "pointer" }}
              >
                Our Projects
              </span>

              {portfolioDropdown && (
                <ul className="dropdown-menu show position-absolute mt-2" style={{ display: "block" }}>
                  <li>
                    <Link className="dropdown-item" to="/active-projects" onClick={() => setPortfolioDropdown(false)}>
                      Active Properties
                    </Link>
                    <Link className="dropdown-item" to="/upcoming-project" onClick={() => setPortfolioDropdown(false)}>
                      Upcoming Projects
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/past-managed-properties" onClick={() => setPortfolioDropdown(false)}>
                      Past Managed Projects
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li className="nav-item mx-3">
              <Link className="nav-link" to="/contact-us">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Icon */}
        <div
          onClick={handleTogglePopup}
          style={{
            paddingRight: '20px',
            fontSize: "25px",
            cursor: "pointer"
          }}
        >
          <img
            src="/images/sidebar-toggler.webp"
            alt="Toggle Contact Info"
            style={{ height: "40px", paddingLeft: "70px" }}
          />
        </div>
      </div>

      {/* Contact Info Popup */}
      {showPopup && (
        <div
          onClick={handleTogglePopup}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              width: "300px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
            }}
          >
            <h3>Contact Info</h3>
            <p><strong>Email:</strong> sunshmanagement@gmail.com</p>
            <p><strong>Phone:</strong> +91 80959 21114</p>
            <p><strong>Phone:</strong> +91 8970041419</p>
            <p><strong>Address:</strong> SunShine Hospitality Management<br />Mathikere, Bangalore, Karnataka 560054</p>
            <button
              onClick={handleTogglePopup}
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                background: "#a04b18",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
