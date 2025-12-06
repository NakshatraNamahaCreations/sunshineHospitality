import React from "react";
import "./Gallery.css";



const images = [
    "/images/floxglove/flox1.webp",
    "/images/floxglove/flox2.webp",
    "/images/floxglove/flox3.webp",
    "/images/floxglove/floax4.webp",
    "/images/floxglove/floax5.webp",
    "/images/floxglove/floax6.webp",
    "/images/floxglove/floax7.webp",
];

const Gallery = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}
            <div className="text-center mb-5">
                 
                <img src="/images/floxglove/logo-1.webp" alt="Logo" className="logo-img" />
            </div>
      <h2 class="display-5 fw-bold font-cormorant" style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "42px"
                            }}>Hotel Foxglove International Bangalore</h2>
                                 <p class="text-muted my-3" style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}>
                                 From 2020 to 2021, Sun Shine Hospitality Management successfully handled the complete setup and operations of Hotel Foxglove International in Bangalore. Our involvement began right from the design and development phase, where we established a comprehensive hospitality infrastructure including a coffee shop, two kitchens (vegetarian and non-vegetarian), a fine-dining restaurant, two banquet halls, and 44 fully equipped guest rooms, along with a professional front office setup. We managed the initial property setup by sourcing and arranging all necessary items required to launch operations efficiently.
                                  <br />
                             In line with government norms, we ensured the timely acquisition of licenses and completion of all documentation processes with the appropriate authorities. Our HR team played a vital role in recruiting and training a dedicated team of approximately 130 staff members, including senior management personnel. Under our active management, the hotel's business experienced remarkable growth, scaling from ground level to a monthly revenue of ₹98 lakhs. Additionally, we established key online tie-ups and registered the business across various digital platforms to expand visibility and sales channels. We also maintained transparency and strategic insight by sharing detailed monthly profit reports with the hotel’s directors, enabling better decision-making and long-term business planning.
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

export default Gallery;
