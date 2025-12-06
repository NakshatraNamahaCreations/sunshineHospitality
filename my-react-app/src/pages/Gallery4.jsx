import React from "react";
import "./Gallery.css";



const images = [
    "/images/upcoming/upcoming1.webp",
    "/images/upcoming/upcoming2.webp",
    "/images/upcoming/upcoming3.webp",
    "/images/upcoming/upcoming4.webp",
    "/images/upcoming/upcoming5.webp",
    "/images/upcoming/upcoming6.webp",
    "/images/upcoming/upcoming7.webp",
    // "/images/upcoming/upcoming8.webp",
    "/images/upcoming/upcoming9.webp",
];

const Gallery4 = () => {
    return (
        <div className="container my-5">
            {/* Logo Centered */}

            {/* Image Grid */}
            <div className="row g-4">
                {images.map((image, index) => (
                    <div className="col-6 col-md-4 col-lg-3" key={index}>
                        <div className="image-card">
                            <img src={image} alt={`img-${index}`} className="img-fluid rounded shadow-sm" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery4;
