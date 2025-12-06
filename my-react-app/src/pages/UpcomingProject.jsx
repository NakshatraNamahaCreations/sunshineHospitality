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
import Gallery4 from "./Gallery4";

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

function UpcomingProject() {
    return (
        <>
            <section class="about-section d-flex align-items-center justify-content-center text-center" >
                <div class="overlay w-100 h-100 d-flex flex-column justify-content-center align-items-center">
                    <h1 class="text-white display-4 fw-bold cormorant-font">Upcoming Project</h1>
                    <nav aria-label="breadcrumb">
                        <ol class="breadcrumb justify-content-center">
                            <li class="breadcrumb-item">
                                <a href="/" class="text-warning text-decoration-none">Home</a>
                            </li>
                            <li class="breadcrumb-item active text-white" aria-current="page">
                              Upcoming Project
                            </li>
                        </ol>
                    </nav>
                </div>
            </section>


            <section class="about-company-section" style={{ minHeight: "75vh", paddingTop: "120px", paddingBottom: "50px" }}>
                <div class="container" style={{ maxWidth: '1400px' }}>
                    <div class="row mb-5">

                        <div class="col-lg-12 mb-4 mb-lg-0">
                            <h6 class="text-uppercase text-brown fw-bold mb-2" style={{ color: '#a04b18', fontSize: "20px" }}> Our Upcoming Project</h6>
                            <h2 class="display-5 fw-bold font-cormorant" style={{
                                fontFamily: '"Cormorant Garamond", serif',
                                fontSize: "42px"
                            }}>Showcasing Excellence in Hospitality Management</h2>
                            <p class="text-muted my-3" style={{
                                fontFamily: 'Roboto, sans-serif',
                                fontSize: '18px',
                                lineHeight: '32px',
                                color: '#6c757d'
                            }}>
                               We’re excited to announce our upcoming ventures, including a serene resort in Wayanad, Kerala, and an open-area resort on the outskirts of Bangalore. Additionally, three new café outlets are in the pipeline across Bangalore and Mysore. We’re also working on the Nakshya project near Chikkaballapur, expanding our footprint in the hospitality and leisure space.        </p>
                        </div>


                    </div>
                    <br />

                    <div class="row align-items-center" style={{ paddingTop: "50px", paddingBottom: "50px" }}>
                              <Gallery4 />
                        
                    </div>
                </div>
            </section>

             

            {/* <CounterSection /> */}

          <TestimonialSection/>
            <Footer1 />
        </>


    );
}

export default UpcomingProject;
