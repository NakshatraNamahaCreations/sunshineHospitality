import React from "react";
import "./Gallery.css";



const images = [
    "/images/omnia/nestates-omnia-5.webp",
    "/images/omnia/nestates-omnia.webp",
    "/images/omnia/omini-2.webp",
    "/images/omnia/omini-3.webp",
    "/images/omnia/omini-4.webp",
    "/images/omnia/omniabanner.jpg",
];

const OmniaGallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">

                <img src="/images/omnia/icon1.png" alt="Logo" className="logo-img" />
            </div>
            <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
            }}>Nestates Omnia(Vintage Villa)</h2>
            <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
            }}>
                Nestates Omnia 2022 (Vintage Villa) introduced an exclusive vintage-themed hospitality concept to the city, bringing together heritage design and modern operational efficiency. From initial property development to the complete setup of the central kitchen and luxurious villa rooms, we managed every aspect of the project. Our scope of work included curating interiors, arranging essential equipment, and ensuring seamless coordination of all on-site setups. We also facilitated the completion of necessary licenses and documentation in strict compliance with government authorities, ensuring the business was ready for a hassle-free launch.
                <br />
                Beyond the setup, our team spearheaded the recruitment and training of staff, established vendor partnerships, and managed the property’s online business registrations. With continuous operational oversight, we provided end-to-end vendor management services to optimize profits and enhance business performance. Regular profit reports and analytics were shared with directors to enable informed decision-making and business growth strategies. This holistic approach ensured that Nestates Omnia was positioned as a standout hospitality offering, combining timeless aesthetics with streamlined management.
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

export default OmniaGallery;
