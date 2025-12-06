import React from "react";
import "./AboutUs.css";
import "./Service.css"
import missionImg from "../assets/images/mission.png";
import aboutImg from "../assets/images/vision.png";
import CounterSection from "./CounterSection";
import nnnn from "../assets/images/right-arrow.png";
import Footer1 from "../components/Footer1";
import TestimonialSection from "./TestimonialSection";
import FaqHome from "../components/FaqHome";
import HotelCarousel from "./HotelCarousel";

const teamMembers = [
    {
        name: 'Mr. Ramesh S',
        role: 'Founder',
        img: '/images/client1.webp',
    },
    {
        name: 'Mr.Rithesh PF',
        role: 'Co Founder',
        img: '/images/client2.webp',
    },
    {
        name: 'Mr. Prabhakar',
        role: 'Operation manager',
        img: '/images/client3.webp',
    },
    {
        name: 'Vijesh V',
        role: 'Assistant Operations Manager',
        img: '/images/client4.webp',
    },
    {
        name: 'Mr.Johnson Buthello',
        role: 'Property Manager',
        img: '/images/client5.webp',
    },
];

function Service() {
    return (
        <>
            <section class="about-section d-flex align-items-center justify-content-center text-center" >
                <div class="overlay w-100 h-100 d-flex flex-column justify-content-center align-items-center">
                    <h1 class="text-white display-4 fw-bold cormorant-font">Services</h1>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb justify-content-center">
                            <li class="breadcrumb-item">
                                <a href="/" class="text-warning text-decoration-none">Home</a>
                            </li>
                            <li class="breadcrumb-item active text-white" aria-current="page">
                                Services
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>


            <section class="about-company-section" style={{ minHeight: "75vh", paddingTop: "120px", paddingBottom: "20px" }}>
                <div class="container" style={{ maxWidth: '1400px' }}>
                    <div class="row mb-5">

                        <div class="col-lg-12 mb-4 mb-lg-0">
                            <h6 class="text-uppercase text-brown fw-bold mb-2" style={{ color: '#a04b18', fontSize: "20px" }}> Our Services</h6>
                            <h2 class="display-5 fw-bold font-cormorant" style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "42px"
                            }}>Elevate your guest Experience with our hospitality management services</h2>
                            <p class="text-muted my-3" style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}>
                                At SunShine Hospitality Management, we offer a comprehensive range of services aimed at transforming hospitality experiences and driving business success. Our expertise lies in understanding the unique demands of the hospitality industry and delivering solutions that enhance both guest satisfaction and operational efficiency. Whether it’s setting up a new outlet or managing the daily operations of an existing one, we act as a dedicated partner, working alongside you to bring your vision to life. Our services span the setup and management of coffee shops, hotels, restaurants, kitchen operations, banquets, vintage villas, and resorts. With a focus on excellence and innovation, we not only help build and launch these ventures but also take on the responsibility of running them as if they were our own. <br />
                                From strategic planning to staff training and customer experience design, every element is handled with care and professionalism. By offering a matrix of interrelated services, we ensure that our clients receive seamless, end-to-end support tailored to their goals and guest expectations. At every stage, our mission is to elevate the standard of hospitality and create memorable, value-driven experiences for both businesses and their customers.
                            </p>
                        </div>


                    </div>
                    <br />

                    <h6 class="text-brown fw-bold mb-2"
                        style={{
                            fontFamily: '"Cormorant Garamond", serif',
                            fontSize: "48px",
                            textAlign: "center",
                            paddingTop: "20px"
                        }}>Complete Hospitality Business Setup & Management Services</h6>
                    <div class="row align-items-center" style={{ paddingTop: "10px", paddingBottom: "10px" }}>

                        <section class="facility-grid">
                            <div class="facility-item">
                                <span class="number">01</span>
                                <h3>Design and Operating Concepts for New Café, Restaurants</h3>
                                <p>Setups of the outlets from Initial Level Including all the business related paper & licence work</p>
                                <i class="fas fa-store fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">02</span>
                                <h3>Recruitment As Per Requirement</h3>
                                <p>Our HR team take interviews and assign persons as requirement with adequate training.</p>
                                <i class="fas fa-user-tie fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">03</span>
                                <h3>Equipment To Service Setups</h3>
                                <p>Plan and execute the based on the best options available in the market</p>
                                <i class="fas fa-tools fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">04</span>
                                <h3>Growth Opportunities</h3>
                                <p>We work on business growth because as your business grows, your branding, balance sheet will grow.</p>
                                <i class="fas fa-chart-line fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">05</span>
                                <h3>Vendor Management Services</h3>
                                <p>We control costs, ensuring excellent service deliverability, reduce potential risks.</p>
                                <i class="fas fa-handshake fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">06</span>
                                <h3>Inventory Management</h3>
                                <p>Our team tracks inventory from purchase to sale to ensure there's enough stock and proper warning of shortage.</p>
                                <i class="fas fa-warehouse fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">07</span>
                                <h3>Staff Training To Improve Efficiency</h3>
                                <p>We provide staff training for exceptional service quality, focusing on behaviour and efficiency to ensure customer satisfaction.</p>
                                <i class="fas fa-chalkboard-teacher fa-2x"></i>
                            </div>

                            <div class="facility-item">
                                <span class="number">08</span>
                                <h3>Create an Online Presence</h3>
                                <p>From website to delivery partner setup, we help design and develop full hospitality operations including cafés, kitchens, restaurants, banquet halls, and front office rooms.</p>
                                <i class="fas fa-globe fa-2x"></i>
                            </div>
                        </section>


                    </div>
                </div>
            </section>



            <CounterSection />


            <HotelCarousel/>
            <FaqHome />
            <Footer1 />
        </>


    );
}

export default Service;
