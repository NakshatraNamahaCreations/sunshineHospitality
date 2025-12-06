import React, { useEffect } from "react";
import Slider from "react-slick";
import HomeSlider from "./HomeSlider";
import about1 from "../assets/images/image1.jpg";
import Hotel_Foxglove from "../assets/images/Hotel_Foxglove.jpg";
// import Hotel_Midtown  from "../assets/images/Hotel_Midtown.jpeg";
import about2 from "../assets/images/image2.jpg";
import nnnn from "../assets/images/right-arrow.png";
import AOS from 'aos';
import 'aos/dist/aos.css';
import "./Home.css";
// import Footer from "../components/Footer"; Hotel_Midtown 
import Footer1 from "../components/Footer1";
// import FooterInsta from "../components/FooterInsta";
import FaqHome from '../components/FaqHome'; // Adjust path if needed ../assets/images/right-arrow.png
import { motion } from "framer-motion";
// import PortfolioSection from "./PortfolioSection";
import TestimonialSection from "./TestimonialSection";
import CounterSection from "./CounterSection";
import HomeSlider1 from "./HomeSlider1";
import AboutSection from "./AboutSection";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import BrandsImages from "./BrandsImages";

const Home = () => {


  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const slides = [
    {
      title: "White Garden (Kalyan Nagar, Bangalore)",
      desc: "Elegant interiors, serene ambiance, and 5-star service.",
      description: "White Garden is a fine-dine restaurant offering global cuisine with 140+ covers. We managed the complete setup from design, interiors, and equipment arrangement to licensing and compliances. Our team handled staff recruitment, vendor management, and online business registrations. We continue to oversee operations, providing monthly profit reports to directors for performance analysis and business growth.",
      image: "/images/whitegarden.webp",
      button: "See More",

    },
    {
      title: "Nestates Omnia 2022 (Vintage Villa)",
      desc: "Bespoke coffee corners designed for comfort and style.",
      description: "Nestates Omnia 2022 (Vintage Villa) introduced a unique vintage villa concept to the city, blending heritage charm with modern hospitality. We managed the entire setup, from central kitchen design and villa room development to interiors, equipment installation, and licensing. Our team handled staff recruitment, vendor coordination, and online business registrations. We continue to oversee daily operations, providing monthly profit reports for business analysis and sustainable growth.",
      image: "/images/omnia/omniabanner.jpg",
      button: "See More"
    },
    {
      title: "Maharsh Bamboo Stay (Devanahalli, Bengaluru)",
      desc: "Functional yet luxurious — ideal for professionals.",
      description: "Maharsh Bamboo Stay is an eco-friendly hideaway crafted for travelers who seek solace in nature’s embrace. Tucked away amidst lush landscapes, this boutique retreat showcases elegantly designed bamboo cottages that fuse rustic aesthetics with modern amenities. Rooted in sustainable principles, every element of Maharsh Bamboo Stay emphasizes the use of natural materials and eco-conscious hospitality, ensuring a minimal ecological footprint.",
      image: "/images/maharsh/MAHARSH8.jpg",
      button: "See More"
    },
  ];


  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".portfolio-card");
    elements.forEach((el, i) => {
      el.style.animationDelay = `${i * 0.2}s`;
      el.classList.add("fade-in-up");
    });
  }, []);


  const portfolioItems = [
    [
      {
        title: "Wellness Retreat Experience Website",
        description: "Developed a serene and user-friendly website for a wellness retreat, showcasing services, experiences, and mindfulness programs.",
        image: "/images/portfolio4.jpg",
        points: [
          "Immersive imagery and calming animations",
          "Daily schedule and program booking",
          "Integration with wellness blog and testimonials"
        ]
      },
      {
        title: "Heritage Hotel Showcase Portal",
        description: "Created an elegant online portal to highlight the legacy, architecture, and stories of a heritage hotel chain.",
        image: "/images/portfolio5.jpg",
        points: [
          "Interactive timeline of historical milestones",
          "Virtual room tours with gallery sliders",
          "Local culture and cuisine section"
        ]
      },
      {
        title: "Restaurant Chain Digital Menu App",
        description: "Built a web-based digital menu system for a chain of restaurants, optimized for mobile/tablets.",
        image: "/images/portfolio6.jpg",
        points: [
          "QR-code based instant access",
          "Filter by diet, spice level, and cuisine",
          "Real-time kitchen availability updates"
        ]
      },
      {
        title: "Multi-Property Booking Engine",
        description: "Engineered a scalable platform where users can search and book across multiple properties owned by a hotel group.",
        image: "/images/portfolio7.jpg",
        points: [
          "Centralized booking with dynamic pricing",
          "Unified loyalty and rewards system",
          "Map-based property discovery"
        ]
      }
    ]
  ];

  const projects = [
    {
      title: 'Hotel Foxglove International Bangalore',
      image: '/images/abut2.webp', // Replace with actual path
      description:
        'A premium business-class hotel offering refined interiors, modern amenities, and seamless hospitality operations.',
    },
    {
      title: 'Garam Chai Café – Calicut & Bangalore',
      image: '/images/banner3.webp', // Replace with actual path
      description:
        'A vibrant café chain serving authentic Indian flavors in a stylish, cozy environment, perfect for casual and quick dining.',
    },
    {
      title: 'Hotel Midtown Suites – Bangalore',
      image: '/images/banner2.webp', // Replace with actual path
      description:
        'A contemporary boutique hotel designed to provide comfort, functionality, and a memorable urban stay experience.',
    },
  ];
  return (
    <>
      {/* <HomeSlider /> */}
      <HomeSlider1 />


      <AboutSection />


      <section class="room-section" style={{ minHeight: "80vh", paddingTop: "100px", paddingBottom: "50px" }}>
        <h2 className="mb-3" style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: "45px", textAlign: "center" }}
        >
          Discover Our Signature Hospitality Services
        </h2>
        <p className="text-muted container" style={{
          fontFamily: 'Roboto, sans-serif',
          fontSize: '18px',
          lineHeight: '32px',
          color: '#6c757d' // optional muted color 
        }}>
          At SunShine Hospitality Management, At SunShine Hospitality Management, we specialize in end-to-end property setup and professional management for cafes, villas, and luxury resorts. From property development, interior design, equipment installation, and government compliances to staff recruitment, vendor coordination, and operational management, we handle every aspect to ensure seamless business operations. We also manage guest experiences, activity coordination, event hosting, and profit analysis, enabling businesses to focus on customer satisfaction and growth. Be it a coffee shop, boutique villa, or nature-inspired resort, we ensure every project runs smoothly with a focus on quality and efficiency.
        </p>
        <br /><br />
        <motion.div
          className="card-container"
          style={{ maxWidth: '1400px' }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="room-card" variants={cardVariants}>
            <img src="/images/MuzirisPhotos/banner1.webp" alt="Luxury Room" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div class="card-content">
              <span class="tag luxury">Luxury</span>
              <h3 style={{ fontSize: '25px' }}>Cafe Muziris</h3>
              {/* <p class="details">Adults: 5 • Size: 59ft</p> */}
              <p class="description" style={{
                fontSize: '16px', fontFamily: 'Roboto, sans-serif',
                lineHeight: '25px',
                color: '#6c757d'
              }}>
                Cafe Muziris – We handled the complete setup of Cafe Muziris, from property development, interiors, and equipment arrangement to licensing and compliance with government authorities. Our team managed staff recruitment, vendor coordination, online business registrations, and continues to oversee operations, including profit analysis and business growth management, ensuring smooth day-to-day operations focused on enhancing customer experience and profitability.
              </p>
              <button>
                Book Now <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </motion.div>


          <motion.div className="room-card" variants={cardVariants}>
            <img src="/images/images (1)/SG19.jpg" alt="Classic Room" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div class="card-content">
              <span class="tag classic">Classic</span>
              <h3 style={{ fontSize: '25px' }}>Sharadha Greens </h3>
              {/* <p class="details">Adults: 5 • Size: 59ft</p> */}
              <p class="description" style={{
                fontSize: '16px', fontFamily: 'Roboto, sans-serif',
                lineHeight: '26px',
                color: '#6c757d'
              }}>
                Sharadha Greens is a beautifully setup and professionally managed villa near Hesaraghatta Lake, Bangalore. The villa features a private pool, a fully equipped kitchen for self-cooking, and a terrace offering serene garden views. Designed for comfort, it includes air-conditioned rooms, a flat-screen TV, and modern amenities. From property setup, interiors, equipment, to staff and operations we manage everything end-to-end to deliver a seamless guest experience.
              </p>
              {/* <p class="price">$53 <span>/per night</span></p> */}
              <button>
                Book Now <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </motion.div>


          <motion.div className="room-card" variants={cardVariants}>
            <img src="/images/HabbaDatesVilla.webp" alt="Classic Room" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
            <div class="card-content">
              <span class="tag classic">Classic</span>
              <h3 style={{ fontSize: '25px' }}>Habba Dates Villa</h3>

              <p class="description" style={{
                fontSize: '16px', fontFamily: 'Roboto, sans-serif',
                lineHeight: '25px',
                color: '#6c757d'
              }}>

                Habba Dates Villa is a fully setup and professionally managed luxury resort located amidst a serene dates farm in Hampasandra, Chikkaballapur. From property development, themed interiors, and unique stay setups like treehouses and glass houses to operational management, we handle the entire guest experience. Our team oversees activity coordination, event hosting, staff management, and daily operations, ensuring a perfect blend of nature-inspired luxury and top-notch service.
              </p>

              <button>
                Book Now <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </motion.div>
        </motion.div>
        <br />
        {/* <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button
            style={{
              backgroundColor: '#d15c00',
              color: 'white',
              fontSize: '20px',
              padding: '12px 30px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#a04b18')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#d15c00')}
          >
            Explore Now
          </button>
        </div> */}
        <CounterSection />

      </section>

      <div className="hero-slider" style={{ minHeight: "75vh", paddingTop: "100px", paddingBottom: "50px" }}>

        <h2 className="mb-3" style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: "45px", textAlign: "center" }}
        >
          Our Portfolio
        </h2>
        <p className="text-muted container" style={{
          fontFamily: 'Roboto, sans-serif',
          fontSize: '18px',
          lineHeight: '32p  x',
          color: '#6c757d' // optional muted color 
        }}>
         At SunShine Hospitality Management, we take pride in crafting and managing diverse hospitality ventures that stand out for their unique concepts, seamless operations, and guest-centric experiences. From boutique cafés and luxury villas to eco-conscious resorts, our portfolio reflects our commitment to excellence in design, development, and management. </p>
        <br />
        <div className="slider-section-wrapper">
          <div className="my-custom-slider">
            <Slider {...settings}>
              {slides.map((slide, index) => (
                <div key={index}>
                  <div className="slide-content">
                    <div className="slide-image">
                      <img src={slide.image} alt={slide.title} />
                    </div>
                    <div className="slide-text">
                      <h2 style={{ fontSize: '46px', lineHeight: '46.5px', fontWeight: 700, fontFamily: '"Cormorant Garamond", serif', }}>{slide.title}</h2>

                      <p
                        style={{
                          fontFamily: 'Roboto, sans-serif',
                          fontSize: '18px',
                          lineHeight: '32px',
                          color: '#6c757d',
                          marginBottom: '16px',
                          // fontWeight: 600,
                          marginTop: '25px',
                        }}
                      >
                        {/* <img src={nnnn} alt="Mission Icon" className="me-3" style={{ maxWidth: "20px", height: "20px" }}/> */}
                        {slide.description}
                      </p>

                      <button
                        style={{
                          backgroundColor: '#d15c00',
                          color: 'white',
                          fontSize: '18px',
                          padding: '15px 30px',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'background-color 0.3s ease',
                          marginTop: '20px',
                        }}
                        onMouseOver={(e) => (e.target.style.backgroundColor = '#a04b18')}
                        onMouseOut={(e) => (e.target.style.backgroundColor = '#d15c00')}
                      >
                        {slide.button}
                      </button>

                    </div>

                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
      {/* <PortfolioSection /> */}
      <TestimonialSection />
   <BrandsImages/>
      {/* Know More Faq */}
      <FaqHome />

      <section className="work-together-section" style={{ minHeight: "55vh", paddingTop: "150px", paddingBottom: "150px", backgroundColor: "#f8f9fa" }}>
        <div className="container" style={{ maxWidth: '1400px', backgroundColor: "#f8f9fa" }} >
          <div className="row align-items-center">

            {/* Left: Contact Form */}
            <div className="col-md-6 mb-4 mb-md-0">
              <form className="p-5 bg-white rounded shadow">
                <h4 className="mb-4" style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: "38px" }}>Get in Touch</h4>
                <div className="mb-3">
                  <input type="text" className="form-control custom-input" placeholder="Your Name" required />
                </div>
                <div className="mb-3">
                  <input type="tel" className="form-control custom-input" placeholder="Phone Number" pattern="[0-9]{10}" />
                </div>

                <div className="mb-3">
                  <input type="email" className="form-control custom-input" placeholder="Email Address" required />
                </div>
                <div className="mb-3">
                  <select className="form-select custom-input" required>
                    <option value="">Select Subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="quote">Request a Quote</option>
                    <option value="support">Support</option>
                  </select>
                </div>
                <div className="mb-3">
                  <textarea className="form-control custom-input" placeholder="Your Message" rows="4" required></textarea>
                </div>
                <button type="submit" className="btn btn-dark w-100">
                  Send Message <i className="fas fa-paper-plane ms-2"></i>
                </button>
              </form>
            </div>

            {/* Right: Text Content */}
            <div className="col-md-6  ps-md-5">
              <h2 className="fw-bold display-6  custom-contactus" style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: "46px", lineHeight: "45.5px" }}>Let’s Work Together</h2>
              <p className="lead mb-4" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'

              }}>
                We’re always on the lookout for exciting new projects. If you are interested in collaborating with us, and I’m here to help. Let’s collaborate to create something amazing that meets your goals and exceeds your expectations.
                want to hear more about our brands, requirements and operating structures, we’d love to hear from you.
              </p>
              <a href="/contact" className="theme-btn">
                Contact Us <i className="fas fa-arrow-right ms-2"></i>
              </a>
            </div>

          </div>

        </div>
      </section>
      {/* <FooterInsta/> f8f9fa*/}
      <Footer1 />
    </>


  );
};

export default Home;
