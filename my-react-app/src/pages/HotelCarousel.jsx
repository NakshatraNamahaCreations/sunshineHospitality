import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const roomData = [
  {
    title: 'Boutique Resort Setup & Operations',
    description: 'Our team handles boutique resort setups from scratch, including architecture coordination, operational strategies, activity planning, staff training, and guest experience management.',
    price: '$185',
    image: '/images/maharsh/MAHARSH28.jpg',
  },
  {
    title: 'Luxury Villa & Homestay Development',
    description: 'We specialize in curating high-end villas and homestays with unique concepts, managing property development, interiors, licenses, guest operations, and full-service management.',
    price: '$173',
    image: '/images/images (1)/SG12.jpg',
  },
  {
    title: 'Healthy Food Concept Promotions',
    description: 'We promote and establish healthy food & beverage outlets with unique menu engineering, supply chain setup, marketing strategies, and positioning for health-conscious consumers.',
    price: '$185',
   image: '/images/images (1)/SG24.jpg',
  },
  {
    title: 'Café & Coffee House Management',
    description: 'From location scouting and setup to staff hiring, vendor management, and daily operations, we manage your café business end-to-end while focusing on profitability and customer satisfaction.',
    price: '$173',
    image: '/images/MuzirisPhotos/IMG_1382.JPG',
  },
    {
    title: 'Custom Business Model Consulting',
    description: 'Our experts help craft bespoke business models tailored to your vision, market dynamics, and operational feasibility for long-term success.',
    price: '$185',
     image: '/images/omnia/omniabanner.jpg',
  },
];

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 1000,
  slidesToShow: 2,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const HotelCarousel = () => {
  return (
    <section className="py-5 bg-light">

        <h2 class="text-center mb-4" 
              style={{
                            fontFamily: '"Cormorant Garamond", serif',
                            fontSize: "48px",
                            textAlign: "center",
                            paddingTop: "20px"
                        }}
        >Specialized Service Verticals & Strategic Add-ons</h2>
<p class="text-center text-muted mb-5"
style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}
>
  We offer focused verticals in hospitality development with powerful add-ons to amplify your business growth, streamline operations, and enhance guest experiences.
</p>

      <div className="container">
        <Slider {...sliderSettings}>
          {roomData.map((room, idx) => (
            <div key={idx} className="p-3">
              <div className="d-flex flex-column flex-md-row bg-white shadow rounded overflow-hidden"style={{ maxHeight: '550px' }}>
                <div className="p-4 flex-fill">
                  <div className="mb-3">
                    <h3 className="fw-bold mb-2"
                            style={{
                            fontFamily: '"Cormorant Garamond", serif',
                            fontSize: "36px",
                           
                            paddingTop: "20px"
                        }}
                    >
                      <a href="/room-details" className="text-dark text-decoration-none">
                        {room.title}
                      </a>
                    </h3>
                    <p className="mb-3 text-muted"
                    style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '16px',
                                lineHeight: '28px',
                            }}
                    >{room.description}</p>
                  </div>
             
                </div>
                <div className="flex-shrink-0">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="img-fluid h-100 w-100 object-fit-cover"
                    style={{ maxHeight: '550px', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default HotelCarousel;
