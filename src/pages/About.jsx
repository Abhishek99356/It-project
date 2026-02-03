import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaBullseye, FaLightbulb, FaArrowRight } from "react-icons/fa";

const AboutPage = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
    <section
  className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/60 z-10"></div>

  {/* Text content */}
  <div className="relative z-20 text-center px-4">
    <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">About Us</h1>
    <p className="text-lg md:text-xl text-white">
      Innovating Technology Solutions for Your Business
    </p>
  </div>
</section>



      {/* Company Intro */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1758691736764-2a88e313b1f2?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Company"
              className="rounded-xl shadow-lg"
            />
          </motion.div>
          <motion.div
            className="md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Who We Are</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We are a forward-thinking IT company dedicated to delivering innovative and reliable technology solutions. Our team of experts leverages the latest tools to help businesses grow and transform in the digital era.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              From custom software development to cloud solutions, we provide end-to-end services that are secure, scalable, and tailored to meet your unique business needs.
            </p>
            {/* <button className="bg-blue-800 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-900 transition">
              Learn More <FaArrowRight />
            </button> */}
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission & Vision</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Our mission is to empower businesses with cutting-edge technology solutions while maintaining highest standards of quality and innovation.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          <motion.div
            className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <FaUsers className="text-5xl text-blue-800 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2 text-center">Our Team</h3>
            <p className="text-gray-600 text-center">
              A skilled team of professionals dedicated to delivering exceptional IT solutions.
            </p>
          </motion.div>
          <motion.div
            className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <FaBullseye className="text-5xl text-blue-800 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2 text-center">Our Mission</h3>
            <p className="text-gray-600 text-center">
              Deliver innovative, reliable, and scalable technology solutions to empower businesses.
            </p>
          </motion.div>
          <motion.div
            className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <FaLightbulb className="text-5xl text-blue-800 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2 text-center">Our Vision</h3>
            <p className="text-gray-600 text-center">
              Be a trusted partner for businesses globally by providing cutting-edge IT solutions.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
