import React from "react";
import "./Gallery.css";



const images = [

    "/images/whitegardenphotos/image01.jpg",
    "/images/whitegardenphotos/image02.jpg",
    "/images/whitegardenphotos/image03.jpg",
    "/images/whitegardenphotos/image04.jpg",
    "/images/whitegardenphotos/image05.jpg",
    "/images/whitegardenphotos/image06.jpg",
    "/images/whitegardenphotos/image07.jpg",
    "/images/whitegardenphotos/image08.jpg",
    "/images/whitegardenphotos/image09.jpg",
    "/images/whitegardenphotos/image10.jpg",
];

const WhiteGardenGallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">
                <img src="/images/whitegardenphotos/logo1.png" alt="Logo" className="logo-img" />
            </div>
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>White Garden(Kalyan Nagar Bangalore)</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
                White Garden is a premium fine-dine restaurant located in Kalyan Nagar, Bangalore, offering a global cuisine experience with a seating capacity of over 140 covers. From initial concept to full-scale operations, Sunshine Hospitality Management meticulously handled the entire setup — including interior design, equipment procurement, and property arrangement. All necessary licenses and regulatory documentation were seamlessly managed to ensure a smooth launch. 
                <br />
               Our team also executed the recruitment and training of staff, established vendor partnerships, and set up online business registrations and delivery integrations. We continue to oversee daily operations with vendor management services and provide monthly profit reports to the directors, ensuring consistent business growth and operational excellence.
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

export default WhiteGardenGallery;
