import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import faqImage from "../assets/images/faqimage.jpg"; // Adjust the path as needed
import "./FaqHome.css"; // Link to your CSS file

const faqData = [
    {
        question: "0.1   What hospitality services do you offer?",
        answer: "We handle everything from hotel/café setup, interiors, kitchen planning, staff hiring, licenses, to full operational management.",
    },
    {
        question: "0.2  Can you set up a café end-to-end?",
        answer: "Yes, like Garam Chai Café, we manage design, equipment, approvals, and launch.",
    },
    {
        question: "0.3 What types of hotels do you work with?",
        answer: "We specialize in 3-star and boutique hotels like Midtown Suites and Foxglove International, handling interiors and operations.",
    },
    {
        question: "0.4 Do you provide post-launch hotel management?",
        answer: "Yes, we offer continued support—daily operations, vendor coordination, and revenue tracking.",
    },
    {
        question: "0.5 How soon can a café turn profitable?",
        answer: "With the right strategy, like for Garam Chai, we reached ₹4L/month within 2 months.",
    },


];

export default function FaqHome() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="faq-container" style={{ minHeight: "55vh", paddingTop: "150px", paddingBottom: "80px" }}>
            <div className="faq-image-section">
                <img src={faqImage} alt="FAQ illustration" className="faq-image" />
                <div className="faq-counters">
                    <div className="counter-box">
                        <span className="counter-top" style={{  fontFamily: "'Playfair Display', serif",}}>10+</span>
                        <p className="counter-bottom" style={{ fontStyle: 'italic' }}>Hospitality Startups Supported</p>
                    </div>
                    <div className="counter-box">
                        <span c className="counter-top" style={{  fontFamily: "'Playfair Display', serif",}}>4+</span>
                        <p className="counter-bottom"style={{ fontStyle: 'italic' }}>Years of Industry Expertise</p>
                    </div>
                
                </div>
            </div>

            <div className="faq-content">
                   <div
                className="mb-3 text-uppercase fw-semibold small"
                style={{ color: '#a04b18', fontSize: "20px" }}
              >
                FAQs
              </div>
                <h2 className="faq-title" style={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: '42px',
                    lineHeight: '46.2px',
                    fontWeight: 600,
                    letterSpacing: 'normal',
                    color: '#0A0807'
                }}>Frequently Asked Questions</h2>
                <div className="faq-list"
                >
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className={`faq-item ${activeIndex === index ? "active" : ""}`}
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="faq-question" style={{

                                fontSize: '24px',
                                lineHeight: '33.6px',
                                fontWeight: 600,
                                letterSpacing: 'normal',
                                paddingBottom:"20px"
                            }}>
                                <span>{item.question}</span>
                                <span className="faq-icon">
                                    {activeIndex === index ? <FaMinus /> : <FaPlus />}
                                </span>
                            </div>
                            {activeIndex === index && (
                                <div className="faq-answer" style={{
                                    // fontFamily: 'Roboto, sans-serif',
                                    fontSize: '18px',
                                    lineHeight: '32px',
                                    fontWeight: 400,
                                    letterSpacing: 'normal'
                                }}>{item.answer}</div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
