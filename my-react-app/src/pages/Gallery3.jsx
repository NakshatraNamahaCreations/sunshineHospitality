import React from "react";
import "./Gallery.css";



const images = [
    "/images/HotelMidtown/hotel1.webp",
   "/images/HotelMidtown/hotel2.webp",
  "/images/HotelMidtown/hotel3.webp",
  "/images/HotelMidtown/hotel4.webp",
   "/images/HotelMidtown/hotel5.webp",
    "/images/HotelMidtown/hotel6.webp",
    "/images/HotelMidtown/hotel7.webp",
];

const Gallery3 = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5" style={{ paddingTop: '40px' }}>
                 
                <img src="/images/HotelMidtown/logo1.webp" alt="Logo" className="logo-img" />
            </div>
      <h2 class="display-5 fw-bold font-cormorant" style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "42px"
                            }}>Hotel Midtown Suites</h2>
                                 <p class="text-muted my-3" style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}>
                                 During 2021 and 2022, Sun Shine Hospitality Management successfully handled the complete setup, design, and development of Hotel Midtown Suites in Bangalore. This comprehensive project included the launch of a full-scale restaurant, a professional-grade kitchen, and 75 well-appointed guest rooms along with an efficient front office. From the very beginning, our team took charge of the initial property setup—managing everything from interiors to essential equipment procurement, arrangement of resources, and overall infrastructure planning to ensure operational readiness.
                                    <br />
                            We ensured full compliance with all legal norms by completing licensing and documentation as mandated by government authorities. For manpower, our HR department took care of recruiting and professionally training 25 staff members, including individuals for key management roles. The hotel operations were supported with strategic vendor management services, allowing the business to steadily grow in profitability. We also enabled online business registrations and tie-ups to expand the digital footprint and booking capacity. To maintain performance transparency, monthly profit reports were shared with the directors for regular review and analysis.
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

export default Gallery3;
