import React, { useState } from "react";
import contactHero from "../assets/contact.jpg";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaMobileAlt } from "react-icons/fa";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    setTimeout(() => {
      setLoading(false);
      setStatus("✅ Your message has been sent successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 1000);
  };

  return (
    <div className="w-full bg-white text-gray-800">

      {/* ✅ Hero Section (Same as Services Page) */}
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${contactHero})` }}
      >
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-white">
            We’d Love to Hear From You
          </p>
        </div>
      </section>

      {/* ✅ Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4">

          {/* Left: Form */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Get In Touch
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Have any questions or need assistance? Fill out the form and our
              team will get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-800 outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-800 outline-none"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-800 outline-none"
              />
              <textarea
                rows="4"
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-800 outline-none"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className={`bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status && (
                <p className="text-green-600 font-medium mt-3">{status}</p>
              )}
            </form>
          </div>

          {/* Right: Address & Info */}
          <div className="md:pl-10 border-t md:border-t-0 md:border-l border-gray-300 pt-10 md:pt-0">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Reach out to us through any of the following contact details.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <FaMapMarkerAlt className="text-xl text-blue-800 mt-1" />
                <p className="text-gray-600 leading-relaxed">
                  <span className="font-semibold block">Office Address</span>
                  4009 & 4010, 4th Floor, Emerald House,  
                  SD Road, Secunderabad, Telangana – 500003
                </p>
              </div>

              <div className="flex gap-4">
                <FaEnvelope className="text-xl text-blue-800 mt-1" />
                <p className="text-gray-600">
                  <span className="font-semibold block">Email</span>
                  info@yourcompany.com
                </p>
              </div>

              <div className="flex gap-4">
                <FaMobileAlt className="text-xl text-blue-800 mt-1" />
                <p className="text-gray-600">
                  <span className="font-semibold block">Mobile</span>
                  +91 98765 43210
                </p>
              </div>

              <div className="flex gap-4">
                <FaPhoneAlt className="text-xl text-blue-800 mt-1" />
                <p className="text-gray-600">
                  <span className="font-semibold block">Phone</span>
                  040-1234-5678
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <div className="w-full h-[400px]">
        <iframe
          title="Office Location"
          src="https://www.google.com/maps?q=Emerald%20House%20SD%20Road%20Secunderabad&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
