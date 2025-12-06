import React from "react";
import "./Gallery.css";



const images = [

    "/images/VilliMaati/barcounter.jpg",
 "/images/VilliMaati/dining.jpg",
  "/images/VilliMaati/Drone (1).JPG",
   "/images/VilliMaati/general 1.jpg",
    "/images/VilliMaati/General 2.jpg",
 "/images/VilliMaati/Lawn.JPG",
    "/images/VilliMaati/General 3 (1).png",
 "/images/VilliMaati/General 3.png",
  "/images/VilliMaati/General 4.png",
   "/images/VilliMaati/general.jpg",
    "/images/VilliMaati/washrooms.jpg",
];

const VillaMaatiGallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">
                <img src="/images/clients/villamaati.png" alt="Logo" className="logo-img" />
            </div>
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>Villamaati Homestay – A Boutique Nature Retreat in Nettigere, Karnataka</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
             Villamaati Homestay in Nettigere, Karnataka, is a boutique nature retreat designed for those seeking a peaceful escape amidst lush chikoo and mango orchards. Located off Kanakapura Road, this beautifully crafted villa features five spacious bedrooms, an entertainment zone with a kitchen, dining, and living area, and an expansive front patio overlooking a private pool, making it perfect for family getaways, small events, or wellness retreats.
               <br />
               Surrounded by scenic courtyards and landscaped gardens, Villamaati blends rustic charm with modern comforts, offering amenities like high-speed Wi-Fi, air-conditioned rooms, outdoor dining spaces, and curated experiences such as bonfires and local cuisine. Just a short drive from Bangalore, Villamaati promises a serene, all-season retreat where guests can reconnect with nature while enjoying privacy and personalized hospitality.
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

export default VillaMaatiGallery;
