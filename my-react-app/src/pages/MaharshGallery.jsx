import React from "react";
import "./Gallery.css";



const images = [
    "/images/maharsh/MAHARSH1.jpg",
    "/images/maharsh/MAHARSH2.jpg",
    "/images/maharsh/MAHARSH3.jpg",
    "/images/maharsh/MAHARSH4.jpg",
    "/images/maharsh/MAHARSH5.jpg",
    "/images/maharsh/MAHARSH6.jpg",
    "/images/maharsh/MAHARSH7.jpg",
    "/images/maharsh/MAHARSH8.jpg",
    "/images/maharsh/MAHARSH9.jpg",
    "/images/maharsh/MAHARSH10.jpg",
    "/images/maharsh/MAHARSH11.jpg",
    "/images/maharsh/MAHARSH12.jpg",
    "/images/maharsh/MAHARSH13.jpg",
    "/images/maharsh/MAHARSH14.jpg",
    "/images/maharsh/MAHARSH15.jpg",
    // "/images/maharsh/MAHARSH16.jpg",
    "/images/maharsh/MAHARSH17.jpg",
    "/images/maharsh/MAHARSH18.jpg",
    "/images/maharsh/MAHARSH19.jpg",
    "/images/maharsh/MAHARSH20.jpg",
    "/images/maharsh/MAHARSH22.jpg",
    "/images/maharsh/MAHARSH23.jpg",
    "/images/maharsh/MAHARSH24.jpg",
    "/images/maharsh/MAHARSH25.jpg",
    "/images/maharsh/MAHARSH26.jpg",
    "/images/maharsh/MAHARSH27.jpg",
    "/images/maharsh/MAHARSH28.jpg",
];

const MaharshGallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">

                <img src="/images/maharsh/Logo.png" alt="Logo" className="logo-img" />
            </div>
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>Maharsh Bamboo Stay – Eco-Friendly Retreat Amidst Nature</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
                Maharsh Bamboo Stay is a unique eco-retreat designed for travelers seeking a tranquil escape amidst lush greenery and sustainable living. Nestled in nature, this boutique stay features beautifully crafted bamboo cottages that blend rustic charm with modern comforts. Built with an eco-conscious vision, every aspect of Maharsh Bamboo Stay reflects a commitment to natural materials, minimal environmental impact, and mindful hospitality.
                <br />
                Perfect for nature lovers, solo travelers, couples, and families, the stay offers a serene environment to unwind, rejuvenate, and reconnect with the outdoors. Guests can enjoy peaceful mornings with bird songs, evenings by a bonfire, and a stay experience that promotes slow living, wellness, and simplicity. Maharsh Bamboo Stay is more than just accommodation — it’s an invitation to live harmoniously with nature.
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

export default MaharshGallery;
