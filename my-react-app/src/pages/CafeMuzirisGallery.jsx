import React from "react";
import "./Gallery.css";



const images = [

    "/images/MuzirisPhotos/banner1.webp",
    "/images/MuzirisPhotos/Image01.jpg",
    // "/images/MuzirisPhotos/Image04.jpg",
    "/images/MuzirisPhotos/image05.jpg",
    "/images/MuzirisPhotos/images02.jpg",
    // "/images/MuzirisPhotos/images03.jpg",
    "/images/MuzirisPhotos/IMG_1377.JPG",
    "/images/MuzirisPhotos/IMG_1381.JPG",
    "/images/MuzirisPhotos/IMG_1382.JPG",
    "/images/MuzirisPhotos/IMG_1383.JPG",
    "/images/MuzirisPhotos/IMG_1387.JPG",
    "/images/MuzirisPhotos/IMG_1388.JPG",
    "/images/MuzirisPhotos/IMG_1389.JPG",
    "/images/MuzirisPhotos/IMG_1393.JPG",
    "/images/MuzirisPhotos/IMG_1394.JPG",
];

const CafeMuzirisGallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            {/* <div className="text-center mb-5">
                <img src="/images/omnia/icon1.png" alt="Logo" className="logo-img" />
            </div> */}
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>Café Muziris – A Taste of India with a Global Twist in Indiranagar</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
                Located in the heart of Indiranagar, Café Muziris is a vibrant café that brings together the rich flavors of India with global culinary influences. Designed to be a cozy and welcoming space, Café Muziris offers an eclectic menu featuring Italian coffees, fusion dishes, and local favorites with a desi twist. Whether you're here for a quick espresso, a relaxed brunch, or a soulful evening with friends, the café promises an inviting atmosphere that feels like a perfect blend of tradition and modern café culture.
                <br />
                From the warm wooden interiors to thoughtfully crafted dishes, every detail at Café Muziris reflects a passion for good food, creative presentation, and personalized service. It’s more than a café — it’s a destination for those who appreciate fresh ingredients, global flavors, and a laid-back vibe in the midst of Bangalore’s bustling Indiranagar.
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

export default CafeMuzirisGallery;
