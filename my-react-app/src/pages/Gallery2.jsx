import React from "react";
import "./Gallery.css";



const images = [
    "/images/GaramChai/garaam1.webp",
    "/images/GaramChai/garaam2.webp",

];

const Gallery2 = () => {
    return (
        <div className="container my-5" style={{ paddingTop: '40px' }}>
            {/* Logo Centered */}
            <div className="text-center mb-5">
                 
                {/* <img src="/images/floxglove/logo-1.webp" alt="Logo" className="logo-img" /> */}
            </div>
      <h2 class="display-5 fw-bold font-cormorant" style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "42px"
                            }}>Garam Chai Café – Calicut & Bangalore</h2>
                                 <p class="text-muted my-3" style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}>
                                 In 2021, Sun Shine Hospitality Management spearheaded the complete setup and operational launch of Garam Chai Café in both Calicut and Bangalore. One of the standout offerings introduced was the unique Rameshwaram Style Dum Chai, which became a crowd favorite. The café was developed within a compact 400-square-foot area, where we oversaw everything from interior design to infrastructure planning. Our team meticulously handled the initial property setup, covering all essential aspects such as interior furnishing, equipment procurement, and resource arrangement to ensure a smooth start.
                                    <br />
                           We also managed the legal side of the business by completing all necessary licensing and documentation as per government requirements. For staffing, our HR division recruited and trained a capable team to handle daily operations effectively. To strengthen the business ecosystem, we provided end-to-end vendor management services and ran the café for an initial trial phase of two months. During this time, the business scaled from ground level to achieving a monthly turnover of ₹4 lakhs. We ensured online platform tie-ups and registered the business for digital presence and growth. Additionally, we maintained financial transparency by submitting monthly profit reports to the directors for performance review and strategic insights.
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

export default Gallery2;
