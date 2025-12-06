import React from "react";
import "./AboutUs.css";
import missionImg from "../assets/images/mission.png";
import aboutImg from "../assets/images/vision.png";
import CounterSection from "./CounterSection";
import nnnn from "../assets/images/right-arrow.png";
import Footer1 from "../components/Footer1";
import ImageGrid from "./BrandsImages";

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

const groupImages = [
  { src: '/images/team1.webp', alt: 'Image 1' },
  { src: '/images/team2.webp', alt: 'Image 2' },
  { src: '/images/team3.webp', alt: 'Image 3' },
  // Add more images here...
];


const images = [
  '/images/image1.jpg',
  '/images/image2.jpg',
  '/images/image3.jpg',
  '/images/image4.jpg',
  '/images/image5.jpg',
];

function AboutUs() {
  return (
    <>
      <section class="about-section d-flex align-items-center justify-content-center text-center" >
        <div class="overlay w-100 h-100 d-flex flex-column justify-content-center align-items-center">
          <h1 class="text-white display-4 fw-bold cormorant-font">About Us</h1>
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb justify-content-center">
              <li class="breadcrumb-item">
                <a href="/" class="text-warning text-decoration-none">Home</a>
              </li>
              <li class="breadcrumb-item active text-white" aria-current="page">
                About
              </li>
            </ol>
          </nav>
        </div>
      </section>


      <section class="about-company-section" style={{ minHeight: "75vh", paddingTop: "120px", paddingBottom: "50px" }}>
        <div class="container" style={{ maxWidth: '1400px' }}>
          <div class="row align-items-center mb-5">

            <div class="col-lg-6 mb-4 mb-lg-0">
              <h6 class="text-uppercase text-brown fw-bold mb-2" style={{ color: '#a04b18', fontSize: "20px" }}> About Sunshine</h6>
              <h2 class="display-5 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "42px"
              }}>We Help to Provide Quality Hotel Services & Foods</h2>
              <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
              }}>
                SunShine Hospitality Management is a passionate collective of professionals driven by a shared commitment to hospitality, food, and wellness. Established in 2020 by Mr. Ramesh S and Mr. Rithesh PF, our company redefines the way hospitality ventures are introduced, developed, and managed across India. <br />

                With a track record of managing over 4+ restaurants and cafés across the country, we specialize in launching, growing, and overseeing hospitality businesses—ranging from boutique hotels to themed restaurants and urban cafés. Our unique approach blends innovation, operational excellence, and strategic guidance, offering investors and partners comprehensive hospitality growth opportunities. <br />
                We believe hospitality is more than just a service—it's an emotion that brings people together. Our team works closely with each client to deliver tailored solutions that not only enhance the guest experience but also strengthen the business's long-term value. Every project reflects our unwavering dedication, diverse capabilities, and commitment to excellence.
              </p>

            </div>

            <div class="col-lg-6">
              <div class="bg-light p-5 rounded shadow-sm" >
                <div class="mb-4 d-flex">
                  <img src={missionImg} alt="Mission Icon" className="me-3" style={{ maxWidth: "40px", height: "40px" }} />

                  <div>
                    <h5 class="font-cormorant fw-bold mb-1" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "32px"
                    }}>Company Mission</h5>
                    <p class="text-muted mb-0" style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      lineHeight: '32px',
                      color: '#6c757d'
                    }}>Our mission is to provide a distinguished hospitality
                      Development and management services through the four key
                      Components of service, relationships, careers and results. We
                      Strive to create a respectable, stable and professional workplace
                      To recognize and celebrate our innovated associates, to uphold
                      Quality standards, and to provide unparalleled services to
                      Support the maximum hospitality clients with utmost growth.
                      In our year of management experience, we have learned that
                      Customer satisfaction is foremost. We have analyzed it and we
                      Have achieved superior levels of customer satisfaction by
                      Paying attention to the finest detail in each and every aspect
                      We do.</p>
                  </div>
                </div>
                <div class="d-flex">
                  <img src={aboutImg} alt="About" className="me-3" style={{ maxWidth: "40px", height: "40px" }} />
                  <div>
                    <h5 class="font-cormorant fw-bold mb-1" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "32px"
                    }}>Hotel & Suites</h5>
                    <p class="text-muted mb-0" style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      lineHeight: '32px',
                      color: '#6c757d'
                    }}>To be a leading force in innovative hospitality management—transforming how hotels, restaurants, and cafés operate by fostering sustainable growth, exceptional service standards, and emotionally enriching experiences for every guest. <br />

                      We envision a future where SunShine Hospitality becomes synonymous with trust, creativity, and hospitality excellence across India and beyond.

                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <br />

          <div class="row align-items-center" style={{ paddingTop: "120px", paddingBottom: "50px" }}>
            <div class="col-lg-6 mb-4 mb-lg-0">
              <img
                src="/images/images (1)/SG20.jpg"
                alt="Mission Icon"
                className="img-fluid"
                style={{ width: "100%", height: "650px", objectFit: "cover" }}
              />

            </div>
            <div class="col-lg-6" style={{
              paddingLeft: "70px"
            }}>
              <h6 class="text-uppercase text-brown fw-bold mb-2"
                style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: "38px"
                }}>Who We Are</h6>
              <h2 class="display-6 fw-bold font-cormorant" style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: "38px"
              }}>Start Your Amazing Adventure!</h2>
              <p class="text-muted" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
              }}>
                At SunShine Hospitality Management, we are a passionate collective of hospitality professionals driven by a shared vision to redefine service, food, and wellbeing. Founded by Mr. Ramesh S and Mr. Rithesh PF in 2020, we are a privately owned company dedicated to introducing, managing, and developing hospitality ventures—including restaurants, cafés, and hotels—on behalf of our partners. Our approach blends deep industry expertise with creativity and care, allowing us to deliver exceptional outcomes for every project we take on. <br />

                We believe in creating meaningful experiences that go beyond business metrics. With over four successful hospitality ventures managed across the country, our work reflects a commitment to innovation, quality, and long-term growth. Whether we're launching a new concept or helping an existing brand scale, we focus on building relationships, empowering teams, and enhancing every touchpoint that contributes to customer satisfaction. At our core, we are problem-solvers, creators, and collaborators, working to leave a lasting positive impact on the hospitality landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className=" bg-light" style={{ minHeight: "75vh", paddingTop: "150px", paddingBottom: "50px" }}>
        <div className="container" style={{ maxWidth: '1400px' }}>
          <h6 class="text-uppercase text-brown fw-bold mb-2" style={{ color: '#a04b18', fontSize: "20px", textAlign: "center" }}> Meet Our Team</h6>
          <h6 class="text-brown fw-bold mb-2"
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "48px",
              textAlign: "center",
              paddingTop: "20px"
            }}>We Have Professional Team Member Who Deliver Hospitality with Passion</h6>


          <div className="row" style={{ paddingTop: "100px" }}>
            {teamMembers.map((member, index) => (
              <div className="col-lg-4 col-md-6 mb-4" key={index}>
                <div className="card team-card text-center border-0 shadow">
                  <div className="team-img-wrapper">
                    <img src={member.img} alt={member.name} className="card-img-top team-img" />

                  </div>
                  <div className="card-body">
                    <h5 className="card-title mb-1" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "25px",
                      textAlign: "center",
                      paddingTop: "20px"
                    }}>{member.name}</h5>
                    <p className="text-muted">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <section class="py-5 bg-light">
          <div class="container">


                  <h6 class="text-brown fw-bold mb-2"
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: "48px",
              textAlign: "center",
              paddingTop: "20px"
            }}>Dedicated Team & Service Excellence</h6>

                      <p class="text-muted my-3" style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                lineHeight: '32px',
                color: '#6c757d'
              }}>
             At SunShine Hospitality, we believe that the foundation of an exceptional guest experience lies in a well-trained and motivated team. Our staff undergo rigorous training to ensure they are equipped with the necessary skills, product knowledge, and service etiquette to deliver top-notch hospitality at every touchpoint. From kitchen operations to front-line guest interactions, we focus on nurturing a culture of attentiveness, professionalism, and genuine care.          </p>
            <br />
            <div class="row justify-content-center align-items-center g-4">

              {groupImages.map((image, index) => (
               <div key={index} className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4 d-flex justify-content-center" >
                  <div
                    className="bg-white border rounded d-flex align-items-center justify-content-center"
                    style={{
                      height: "350px",   // Increase container height
                      width: "100%",     // Full width within column
                      maxWidth: "800px"  // Limit max-width per column
                    }}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="img-fluid"
                      style={{
                        maxHeight: "500px",  // Increase image max height
                        maxWidth: "100%",    // Make it responsive
                        objectFit: "contain",
                        padding: "0"         // Remove padding if not needed
                      }}
                    />
                  </div>
                </div>

              ))}



            </div>
          </div>
        </section>


      </section>

      <CounterSection />
      <br />
      <ImageGrid />

      <section className="why-choose-us-section" style={{ minHeight: "75vh", paddingTop: "150px", paddingBottom: "50px" }}>
        <div className="container" style={{ maxWidth: '1400px' }}>
          <div className="row align-items-center">
            {/* Left side room list */}
            <div className="col-md-6">
              <div className="room-list mb-4">
                <div className="room-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h5 className="mb-1 fw-bold" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "25px",

                      paddingTop: "20px"
                    }}>Trusted Reputation</h5>
                    <p style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      lineHeight: '32px',

                    }}>Over 4+ years of exceptional service and customer satisfaction in the hospitality industry.</p>

                  </div>
                  <button className="circle-button">
                    <img src={nnnn} alt="Mission Icon" className="me-1" style={{ maxWidth: "20px", height: "20px" }} />
                  </button>
                </div>
                <div className="room-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h4 className="why-title" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "25px",

                      paddingTop: "20px"
                    }}>Professional Staff</h4>
                    <p style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      lineHeight: '32px',

                    }}>Our experienced and friendly team ensures a seamless and personalized stay.</p>

                  </div>
                  <button className="circle-button">
                    <img src={nnnn} alt="Mission Icon" className="me-1" style={{ maxWidth: "20px", height: "20px" }} />
                  </button>
                </div>
                <div className="room-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h4 className="why-title" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "25px",

                      paddingTop: "20px"
                    }}>Clean & Safe Environment</h4>
                    <p style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      lineHeight: '32px',

                    }}>We prioritize hygiene and safety, maintaining top standards across all our properties.</p>

                  </div>
                  <button className="circle-button">
                    <img src={nnnn} alt="Mission Icon" className="me-1" style={{ maxWidth: "20px", height: "20px" }} />
                  </button>
                </div>
                <div className="room-item d-flex justify-content-between align-items-center py-3 border-bottom">
                  <div>
                    <h4 className="why-title" style={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: "25px",
                      paddingTop: "20px"
                    }}>Modern Amenities</h4>
                    <p style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      lineHeight: '32px',

                    }}>Fully equipped rooms, fast Wi-Fi, delicious dining, and 24/7 customer support.</p>

                  </div>
                  <button className="circle-button">
                    <img src={nnnn} alt="Mission Icon" className="me-1" style={{ maxWidth: "20px", height: "20px" }} />
                  </button>
                </div>
              </div>
            </div>



            {/* Right side image with content overlap */}
            <div className="col-md-6 position-relative" style={{ paddingLeft: '20px' }}>
              <img src="/images/image1.jpg" alt="Hotel" className="img-fluid rounded" />
              <div className="experience-overlay bg-orange text-white p-4 rounded" style={{ marginLeft: "80px" }}>
                <h5 className="fw-bold" style={{
                  fontFamily: '"Cormorant Garamond", serif',
                  fontSize: "25px",
                  paddingTop: "20px"
                }}>25+ Years Of Experience In Hotel Services</h5>
                <div className="d-flex justify-content-between mt-3 mb-1">
                  <span style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: "25px",
                    paddingTop: "20px"
                  }}>Quality</span>
                  <span>89%</span>
                </div>
                <div className="progress mb-3">
                  <div className="progress-bar bg-light" role="progressbar" style={{ width: "89%" }}></div>
                </div>
                <div className="d-flex justify-content-between mb-1">
                  <span style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: "25px",
                    paddingTop: "20px"
                  }}>Performance</span>
                  <span>76%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar bg-light" role="progressbar" style={{ width: "76%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer1 />
    </>


  );
}

export default AboutUs;
