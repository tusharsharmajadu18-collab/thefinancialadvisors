import { useState, useRef } from "react";

export default function FinancialAdvisorsWebsite() {
  const contactSectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const scrollToContact = () => {
    contactSectionRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const handleSubmit = () => {
    const whatsappMessage = `Hello, I am ${formData.name}%0AEmail: ${formData.email}%0AMobile: ${formData.mobile}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/918273448683?text=${whatsappMessage}`, '_blank');
  };

  const services = [
    {
      name: "Income Tax Filing",
      icon: "🧾"
    },
    {
      name: "GST Registration & Return Filing",
      icon: "📑"
    },
    {
      name: "Accounting & Bookkeeping",
      icon: "📚"
    },
    {
      name: "Business Registration",
      icon: "🏢"
    },
    {
      name: "Audit Support",
      icon: "🔍"
    },
    {
      name: "TDS Filing",
      icon: "💼"
    },
    {
      name: "Financial Planning",
      icon: "📈"
    },
    {
      name: "Investment Guidance",
      icon: "💰"
    },
    {
      name: "Website Making",
      icon: "💻"
    },
    {
      name: "Loans & Finances",
      icon: "🏦"
    }
  ];

  const reviews = [
    {
      name: "Rohit Verma",
      text: "Very professional team. They handled my GST and income tax filing smoothly and saved me a lot of time."
    },
    {
      name: "Anjali Gupta",
      text: "Excellent financial advisory service with quick response and proper guidance for business compliance."
    },
    {
      name: "Amit Agarwal",
      text: "The team helped me with company registration and taxation work in a very transparent manner."
    },
    {
      name: "Priya Sharma",
      text: "Highly recommended for accounting and tax related services. Professional and trustworthy advisors."
    },
    {
      name: "Deepak Jain",
      text: "Very cooperative team with excellent financial knowledge. Their consultancy helped my business grow smoothly."
    },
    {
      name: "Sneha Kapoor",
      text: "Professional behaviour and quick support for GST and accounting services. Extremely satisfied with the experience."
    },
    {
      name: "Mohit Bansal",
      text: "Reliable financial advisors with transparent working and proper guidance for startups and taxation."
    },
    {
      name: "Ritika Arora",
      text: "Excellent experience working with the team. They provide timely responses and practical business solutions."
    }
  ];

  const team = [
    {
      name: "Tushar Sharma",
      phone: "8273448683"
    },
    {
      name: "Satyam Aggarwal",
      phone: "9027875439"
    },
    {
      name: "Kartikay Bansal",
      phone: "7409085389"
    }
  ];

  return (
    <div className="bg-[#0f0f0f] text-[#f5e6c8] min-h-screen font-['Poppins']">
      {/* Top Bar */}
      <div className="bg-black border-b border-[#6b4f3b] text-[#d4af37] px-6 py-3 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex flex-wrap items-center gap-6">
            <span>📍 Hanuman Nagar Chowk, Shyam Nagar, Saharanpur</span>
            
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <span>🟢 Open Now</span>
            <span>🕘 Mon to Sat : 9AM - 7PM</span>
          </div>
        </div>
      </div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-black via-[#2b1d14] to-[#5c4433] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-6 font-['Playfair_Display'] tracking-wide text-[#d4af37] drop-shadow-lg">
              The Financial Advisors
            </h1>
            <p className="text-lg text-[#d6c2a8] mb-6">
              Trusted experts in Taxation, Accounting, GST Compliance,
              Financial Planning and Business Advisory Services.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={scrollToContact}
                className="bg-[#d4af37] text-black px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition"
              >
                Get Consultation
              </button>
              <button
                onClick={scrollToContact}
                className="border border-white px-6 py-3 rounded-2xl font-semibold hover:bg-[#d4af37] hover:text-black transition"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="bg-[#1a1a1a]/80 backdrop-blur-md border border-[#6b4f3b] rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Why Choose Us?</h2>
            <ul className="space-y-4 text-[#f5e6c8]">
              <li>✔ Experienced Tax & Finance Professionals</li>
              <li>✔ Fast and Accurate Compliance Services</li>
              <li>✔ Affordable Business Solutions</li>
              <li>✔ Personalized Client Support</li>
              <li>✔ Trusted by Businesses & Individuals</li>
            </ul>

            <div className="mt-8 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1 text-[#d4af37]">
                  <span>Client Satisfaction</span>
                  <span>98%</span>
                </div>
                <div className="w-full bg-[#2a1d14] rounded-full h-3">
                  <div className="bg-[#d4af37] h-3 rounded-full w-[98%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1 text-[#d4af37]">
                  <span>Tax Filing Accuracy</span>
                  <span>95%</span>
                </div>
                <div className="w-full bg-[#2a1d14] rounded-full h-3">
                  <div className="bg-[#8b5e3c] h-3 rounded-full w-[95%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1 text-[#d4af37]">
                  <span>Business Growth Support</span>
                  <span>92%</span>
                </div>
                <div className="w-full bg-[#2a1d14] rounded-full h-3">
                  <div className="bg-[#c89b6d] h-3 rounded-full w-[92%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20 px-6 bg-[#111111]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 font-['Playfair_Display'] tracking-wide text-[#d4af37]">
            Founders
          </h2>
          <p className="text-[#c7b299] mb-12">
            Meet the trusted partners leading our financial advisory firm.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border border-[#6b4f3b] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
              >
                <div className="w-24 h-24 rounded-full bg-[#5a3a29] border-2 border-[#e6d3b3] mx-auto mb-4 flex items-center justify-center text-3xl text-white shadow-xl">
                  🏛️
                </div>
                <h3 className="text-2xl font-semibold font-['Playfair_Display'] tracking-wide text-[#f5e6c8]">
                  {member.name}
                </h3>
                <p className="text-[#d4af37] mt-2 font-medium">Partner</p>
                
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 font-['Playfair_Display'] tracking-wide">Our Services</h2>
          <p className="text-[#c7b299] mb-12">
            Professional financial and taxation services tailored for individuals and businesses.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#181818] border border-[#6b4f3b] rounded-3xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 transition"
              >
                <div className="text-5xl mb-4 text-[#8b5e3c] drop-shadow-lg">{service.icon}</div>
                <h3 className="font-semibold text-lg text-[#f5e6c8]">{service.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Gallery */}
      <section className="py-20 px-6 bg-[#111111]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 font-['Playfair_Display'] tracking-wide text-[#d4af37]">
            Our Work
          </h2>
          <p className="text-[#c7b299] mb-12">
            Delivering professional financial, taxation and business solutions for clients.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
              alt="Financial Meeting"
              className="rounded-3xl shadow-2xl h-80 w-full object-cover hover:scale-105 transition duration-300"
            />

            <img
              src="https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=1200&auto=format&fit=crop"
              alt="Accounting Work"
              className="rounded-3xl shadow-2xl h-80 w-full object-cover hover:scale-105 transition duration-300"
            />

            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop"
              alt="Business Consultancy"
              className="rounded-3xl shadow-2xl h-80 w-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop"
              alt="finance"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6 font-['Playfair_Display'] tracking-wide">About Our Firm</h2>
            <p className="text-[#c7b299] leading-8 mb-6">
              We provide complete financial advisory solutions including accounting,
              taxation, GST services, audit support and financial consultancy.
              Our goal is to help businesses and individuals stay financially organized,
              compliant and growth-focused.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#2a1d14] p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-[#d4af37]">500+</h3>
                <p>Happy Clients</p>
              </div>

              <div className="bg-[#2a1d14] p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-[#d4af37]">5+</h3>
                <p>Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#141414] py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 font-['Playfair_Display'] tracking-wide">Our Advisors</h2>
          <p className="text-[#c7b299] mb-12">
            Dedicated professionals committed to helping clients with reliable financial guidance.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] border border-[#6b4f3b] p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
              >
                <div className="w-24 h-24 rounded-full bg-[#5a3a29] border-2 border-[#e6d3b3] mx-auto mb-4 flex items-center justify-center text-3xl text-white shadow-xl">
                  👨‍💼
                </div>
                <h3 className="text-2xl font-semibold font-['Playfair_Display'] tracking-wide">{member.name}</h3>
                <p className="text-[#d4af37] mt-2 font-medium">Financial Advisor</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-[#111111]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 font-['Playfair_Display'] tracking-wide">Client Reviews</h2>
          <p className="text-[#c7b299] mb-12">
            Trusted by clients for reliable financial and taxation services.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-[#1a1a1a] p-6 rounded-3xl shadow-md hover:shadow-xl transition"
              >
                <div className="text-[#d4af37] text-xl mb-4">★★★★★</div>
                <p className="text-[#c7b299] mb-4">“{review.text}”</p>
                <h4 className="font-semibold">{review.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section
        ref={contactSectionRef}
        className="py-16 px-6 bg-[#111111] border-y border-[#6b4f3b]"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 font-['Playfair_Display'] tracking-wide text-[#d4af37]">
            Contact Us
          </h2>

          <div className="grid md:grid-cols-4 gap-8 mt-12">
            <div className="bg-[#1a1a1a] border border-[#6b4f3b] rounded-3xl p-8 shadow-xl">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-semibold mb-4 text-[#f5e6c8]">Call Us</h3>
              <p className="text-[#c7b299] leading-8">
                +91 8273448683<br />
                +91 9027875439<br />
                +91 7409085389
              </p>
            </div>

            <div className="bg-[#1a1a1a] border border-[#6b4f3b] rounded-3xl p-8 shadow-xl">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-2xl font-semibold mb-4 text-[#f5e6c8]">Office Address</h3>
              <p className="text-[#c7b299] leading-8">
                Hanuman Nagar Chowk,<br />
                Shyam Nagar, Saharanpur<br />
                Uttar Pradesh - 247001
              </p>
            </div>

            <div className="bg-[#1a1a1a] border border-[#6b4f3b] rounded-3xl p-8 shadow-xl">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-2xl font-semibold mb-4 text-[#f5e6c8]">Email Us</h3>
              <p className="text-[#c7b299] leading-8 break-all">
                thefinancialadvisors247@gmail.com
              </p>
            </div>

            <div className="bg-[#1a1a1a] border border-[#6b4f3b] rounded-3xl p-8 shadow-xl">
              <div className="text-5xl mb-4">🕘</div>
              <h3 className="text-2xl font-semibold mb-4 text-[#f5e6c8]">Working Hours</h3>
              <p className="text-[#c7b299] leading-8">
                Monday to Saturday<br />
                9:00 AM – 7:00 PM<br />
                Sunday Closed
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gradient-to-r from-black via-[#2b1d14] to-[#5c4433] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
          <p className="text-[#d6c2a8] mb-4">
            Contact us for professional taxation, accounting and financial advisory services.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="p-4 rounded-2xl bg-[#1a1a1a] text-[#f5e6c8] border border-[#6b4f3b]"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="p-4 rounded-2xl bg-[#1a1a1a] text-[#f5e6c8] border border-[#6b4f3b]"
            />
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="p-4 rounded-2xl bg-[#1a1a1a] text-[#f5e6c8] border border-[#6b4f3b] md:col-span-2"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="5"
              className="p-4 rounded-2xl bg-[#1a1a1a] text-[#f5e6c8] border border-[#6b4f3b] md:col-span-2"
            ></textarea>
          </div>

          <button
            onClick={handleSubmit}
            className="mt-8 bg-[#d4af37] text-black px-8 py-4 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
          >
            Send Inquiry
          </button>

          <div className="mt-12 bg-[#1a1a1a]/90 border border-[#6b4f3b] rounded-3xl p-8 text-left shadow-xl">
            <h3 className="text-2xl font-bold mb-4 font-['Playfair_Display'] tracking-wide">Office Address</h3>
            <p className="text-[#d6c2a8] leading-8 mb-6">
              Hanuman Nagar Chowk, Shyam Nagar,<br />
              Saharanpur – 247001, Uttar Pradesh
            </p>

            <div className="w-full rounded-2xl overflow-hidden shadow-xl border border-[#6b4f3b] bg-[#1a1a1a] p-8 text-center">
              <div className="text-6xl mb-4">📍</div>
              <h4 className="text-2xl font-bold text-[#d4af37] mb-4">
                Visit Our Office
              </h4>
              <p className="text-[#d6c2a8] leading-8 mb-6">
                Hanuman Nagar Chowk, Shyam Nagar,<br />
                Saharanpur – 247001, Uttar Pradesh
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hanuman+Nagar+Chowk+Shyam+Nagar+Saharanpur+247001"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#d4af37] text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
              >
                Open Location in Google Maps
              </a>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Hanuman+Nagar+Chowk+Shyam+Nagar+Saharanpur+247001"
              aria-label="📍 Get Directions to Hanuman Nagar Chowk, Shyam Nagar, Saharanpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-[#d4af37] text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-[#c7b299] py-8 text-center">
        <p>© 2026 The Financial Advisors. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
