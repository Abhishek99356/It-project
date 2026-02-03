
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate("/about"); // redirect to About page
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Image */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1603201667230-bd139210db18?q=80&w=1188&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="About Us"
            className="rounded-xl shadow-lg"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            About Our Company
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            We are a forward-thinking IT company dedicated to delivering
            innovative and reliable technology solutions. Our team of skilled
            professionals leverages the latest tools and best practices to
            help businesses grow, optimize, and transform in the digital era.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            From custom software development to cloud solutions, we provide
            end-to-end services that are secure, scalable, and designed to
            meet your unique business needs.
          </p>
          <button
            onClick={handleLearnMore}
            className="bg-blue-800 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-900 transition"
          >
            Learn More <FaArrowRight />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
