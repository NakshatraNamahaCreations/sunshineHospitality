import React from "react";
import Slider from "react-slick";

const testimonials = [
  {
    name: "Mr.Eapen Pothan Poothicote",
    // title: "Junior Manager",
    image: "/images/man.png",
    message:
      "The contentment in working with Sunshine Management is noteworthy. They helped us set up the café right from inception to making it run and working as partners at every stage!",
    rating: 5
  },
  {
    name: "Mr. Venkatesh",
    // title: "Marketing Lead",
        image: "/images/man.png",
    message:
      "Sunshine professional management services for hospitality related assets such as Outlet Setup & Run the Business like work Partner, Each steps of the business SSHM team helped lot.",
    rating: 5
  },
  {
  name: "Shams W.Pawel",
  // title: "Founder, PixelForge Studios",
  image: "/images/man.png",
  message:
    "What really stood out for me, however, was the level of service provided by Sunshine Hospitality Management. From the front desk to the housekeeping staff, everyone went above and beyond to ensure that my stay was as pleasant as possible.",
  rating: 5
},

];

const TestimonialSection = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  return (
    <section
      className="py-5 bg-light"
      style={{
        paddingTop: "120px",
  
        fontFamily: '"Cormorant Garamond", serif',
        minHeight: "75vh",
        paddingBottom: "50px" 
      }}
    >
      <div className="container" style={{  paddingTop: "120px",maxWidth: "1320px" }}>
        <div className="row justify-content-center mb-5">
          <div className="col-lg-10 text-center">
            <h2 className="mb-3" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '42px' }}>What Our Clients Say</h2>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', color: '#555' }}>
              Our work speaks through the voices of our clients. From startups to established brands, we’ve helped businesses grow, transform, and thrive. 
              Here’s what a few of them had to say about their experience working with us — in their own words.
            </p>
          </div>
        </div>
        <br />
        <div className="row align-items-center gx-5 gy-5">
          {/* Left: Testimonials */}
          <div className="col-lg-6">
            <Slider {...settings}>
              {testimonials.map((t, index) => (
                <div
                  key={index}
                  className="p-4 shadow rounded bg-white"
                  style={{ minHeight: "320px" }}
                >
                  <div className="d-flex align-items-center mb-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="rounded-circle me-3"
                      style={{ width: "60px", height: "60px", objectFit: "cover" }}
                    />
                    <div>
                      <h5 className="mb-1 fw-bold" style={{ fontSize: "22px", lineHeight: "1.7"}}>{t.name}</h5>
                      <small className="text-muted" style={{ fontSize: "18px", lineHeight: "1.7", color: "#444" }}>{t.title}</small>
                    </div>
                  </div>
                  <p style={{ fontSize: "20px", lineHeight: "1.7", color: "#444" }}>
                    <span className="fs-3 text-brown">“</span>
                    {t.message}
                    <span className="fs-3 text-brown">”</span>
                  </p>
                  <div className="text-warning">
                    {[...Array(t.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* Right: Image */}
          <div className="col-lg-6 text-center">
            <img
              src="/images/clients.jpg"
              alt="Client Testimonials"
              className="img-fluid rounded shadow"
              style={{ maxHeight: "500px", objectFit: "cover", width: "100%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
