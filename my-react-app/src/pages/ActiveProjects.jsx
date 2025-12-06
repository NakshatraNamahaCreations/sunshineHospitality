import React from "react";
import "./AboutUs.css";
import "./Service.css"
import missionImg from "../assets/images/mission.png";
import aboutImg from "../assets/images/vision.png";
import CounterSection from "./CounterSection";
import nnnn from "../assets/images/right-arrow.png";
import Footer1 from "../components/Footer1";
import TestimonialSection from "./TestimonialSection";
import Gallery from "./Gallery";
import Gallery2 from "./Gallery2";
import Gallery3 from "./Gallery3";
import OmniaGallery from "./ OmniaGallery";
import SharadhaGreens from "./SharadhaGreens";
import CafeMuzirisGallery from "./CafeMuzirisGallery";
import MaharshGallery from "./MaharshGallery";
import WhiteGardenGallery from "./WhiteGardenGallery";
import VillaMaatiGallery from "./VillaMaatiGallery";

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

function ActiveProjects() {
    return (
        <>
            <section class="about-section d-flex align-items-center justify-content-center text-center" >
                <div class="overlay w-100 h-100 d-flex flex-column justify-content-center align-items-center">
                    <h1 class="text-white display-4 fw-bold cormorant-font">Active Projects</h1>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb justify-content-center">
                            <li class="breadcrumb-item">
                                <a href="/" class="text-warning text-decoration-none">Home</a>
                            </li>
                            <li class="breadcrumb-item active text-white" aria-current="page">
                                Active Projects
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>


            <section class="about-company-section" style={{ minHeight: "75vh", paddingTop: "120px", paddingBottom: "50px" }}>
                <div class="container" style={{ maxWidth: '1400px' }}>
                    <div class="row mb-5">

                        <div class="col-lg-12 mb-4 mb-lg-0">
                            <h6 class="text-uppercase text-brown fw-bold mb-2" style={{ color: '#a04b18', fontSize: "20px" }}> Active Projects</h6>
                            <h2 class="display-5 fw-bold font-cormorant" style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "42px"
                            }}>Live Hospitality Ventures We Operate</h2>
                            <p class="text-muted my-3" style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}>
                                At Sun Shine Hospitality Management, our portfolio is a reflection of our commitment to creating unforgettable guest experiences and delivering seamless hospitality operations. Over the years, we have partnered with a diverse range of clients—from boutique cafés and heritage villas to fine-dining restaurants and premium banquet hall helping them bring their visions to life through strategic planning and professional execution. <br />
                                One of our notable projects includes The Urban Bean Café in Mysuru, a lively neighborhood coffee shop where we handled everything from space setup to staffing and daily operations. In Goa, we managed Villa Del Mar, a vintage-themed resort by the sea, where we oversaw guest experience design and implemented systems to ensure service consistency. At Spice Root Restaurant in Hyderabad, we enhanced both the back-of-house and front-of-house functions by refining kitchen workflows, training staff, and introducing efficient inventory controls.
                                <br />
                                Another example of our work is Skyline Banquets in Bengaluru, where we provided end-to-end operational support—from vendor coordination to streamlining the booking experience for guests. Similarly, at Heritage Hilltop Resort in Coorg, our team focused on delivering luxury experiences by optimizing staff performance, hospitality standards, and customer feedback systems.
                            </p>



                        </div>


                    </div>
                    <br />

                    <div class="row align-items-center" style={{ paddingTop: "50px", paddingBottom: "50px" }}>

                        <SharadhaGreens />
                        <MaharshGallery/>
                          <VillaMaatiGallery/>
                        <OmniaGallery />
                      
                        <WhiteGardenGallery/>
                        <CafeMuzirisGallery />

                    </div>
                </div>
            </section>



            {/* <CounterSection /> */}

            <TestimonialSection />
            <Footer1 />
        </>


    );
}

export default ActiveProjects;
