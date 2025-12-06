import React from "react";
import "./Gallery.css";



const images = [
    "/images/images (1)/SG1.jpg",
    "/images/images (1)/SG2.jpg",
    "/images/images (1)/SG3.jpg",
    // "/images/Sharadha/SG4.jpg",
    "/images/images (1)/SG5.jpg",
    // "/images/Sharadha/SG6.jpg",
    // "/images/Sharadha/SG7.jpg",
    "/images/images (1)/SG8.jpg",
    "/images/images (1)/SG9.jpg",
    "/images/images (1)/SG10.jpg",
    "/images/images (1)/SG11.jpg",
    "/images/images (1)/SG12.jpg",
    "/images/images (1)/SG13.jpg",
    "/images/images (1)/SG14.jpg",
    "/images/images (1)/SG15.jpg",
    "/images/images (1)/SG16.jpg",
    "/images/images (1)/SG17.jpg",
    "/images/images (1)/SG18.jpg",
    "/images/images (1)/SG19.jpg",
    "/images/images (1)/SG20.jpg",
    // "/images/Sharadha/SG22.jpg",
    "/images/images (1)/SG23.jpg",
    "/images/images (1)/SG24.jpg",
    // "/images/Sharadha/SG25.jpg",
];

const SharadhaGreens = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">

                <img src="/images/images (1)/icon1.png" alt="Logo" className="logo-img" />
            </div>
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>Sharadha Greens – Heritage Villa Resort Near Bangalore</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
                Sharadha Greens is an exquisite heritage villa resort near Hesaraghatta Lake, blending timeless charm with modern luxury, just an hour from Central Bangalore. Nestled amidst serene landscapes, the villa offers a peaceful retreat where guests can reconnect with nature, away from the city's chaos. Designed with heritage-inspired interiors, lush courtyards, and cozy spaces for rejuvenation, Sharadha Greens is ideal for family getaways, intimate celebrations, or weekend escapes, offering a personalized stay with every modern comfort.
                <br />
                Featuring a private pool, garden spaces, and spacious rooms, the villa embodies a tranquil, slow-living experience. Managed by SunShine Hospitality, we oversee every aspect from property development, interiors, and equipment setup to staff recruitment, vendor coordination, and daily operations, ensuring seamless guest experiences, operational excellence, and business growth.
            </p>
            <br /> <br />
            {/* Image Grid */}
       <div className="container">
  <div className="row gx-4 gy-4">  {/* <-- Add g-4 or g-3 */}
    {images.map((image, index) => (
      <div className="col-6 col-md-4 col-lg-4" key={index}>
        <div className="image-card">
          <img
            src={image}
            alt={`img-${index}`}
            className="img-fluid rounded shadow-sm"
            style={{ width: '100%', height: '450px' }}
          />
        </div>
      </div>
    ))}
  </div>
</div>

        </div>
    );
};

export default SharadhaGreens;
