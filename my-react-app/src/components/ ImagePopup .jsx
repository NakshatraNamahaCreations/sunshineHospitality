import React, { useState } from "react";

const ImagePopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div>
      {/* 🔘 Image that triggers the popup */}
      <div
        onClick={() => setShowPopup(true)}
        style={{
          paddingLeft: "150px",
          fontSize: "25px",
          fontFamily: "Inter, sans-serif",
          cursor: "pointer",
          display: "inline-block",
        }}
      >
        <img
          src="/images/sidebar-toggler.webp"
          alt="Open Contact Popup"
          style={{
            height: "40px",
            filter: "invert(1)",
          }}
        />
      </div>

      {/* 📦 Popup Modal */}
      {showPopup && (
        <div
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
          onClick={() => setShowPopup(false)} // Close on background click
        >
          <div
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the box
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
            <h3 style={{ marginBottom: "15px" }}>Contact Info</h3>
            <p><strong>Email:</strong> contact@yourcompany.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Address:</strong> 123, MG Road, Bangalore</p>
            <button
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                border: "none",
                background: "#1D1B1A",
                color: "#fff",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImagePopup;
