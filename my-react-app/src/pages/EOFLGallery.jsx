import React from "react";
import "./Gallery.css";



const images = [
    "/images/EOFLPhotos/Image01.jpg",
    "/images/EOFLPhotos/Image02.jpg",
    "/images/EOFLPhotos/Image03.jpg",
    "/images/EOFLPhotos/groupphoto.webp",
];

const EOFLGallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">

                <img src="/images/EOFLPhotos/eofl_logo1.webp" alt="Logo" className="logo-img" />
            </div>
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>Essence of Life & Coffee House (Hosur, Tamil Nadu)</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
                Essence of Life & Coffee House in Hosur, Tamil Nadu, is a uniquely curated restaurant and coffee shop that blends traditional culinary styles with a modern approach to health and wellness. Offering a menu rich in healthy food and beverages, the outlet also features a retail section for fresh, wholesome batters. Sunshine Hospitality Management managed the entire project from design to development, including interior setups, equipment arrangement, and property readiness.
                <br />
                We handled all licensing and regulatory formalities as per government norms, ensuring a smooth launch process. Our HR team executed staff recruitment and training, while vendor partnerships and online business registrations were established to streamline operations. With continuous vendor management, profit optimization, and monthly business performance reports for directors, we ensure the café operates efficiently and grows sustainably.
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

export default EOFLGallery;
