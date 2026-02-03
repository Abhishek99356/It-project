// const features = [
//   {
//     title: "Experienced Team",
//     desc: "Our skilled professionals bring years of industry expertise to deliver reliable IT solutions.",
//     icon: "👨‍💻",
//   },
//   {
//     title: "On-Time Delivery",
//     desc: "We follow agile processes to ensure timely project completion without compromising quality.",
//     icon: "⏱️",
//   },
//   {
//     title: "Secure & Scalable",
//     desc: "We build secure, scalable systems that grow with your business needs.",
//     icon: "🔒",
//   },
//   {
//     title: "24/7 Support",
//     desc: "Our dedicated support team is always available to assist you anytime.",
//     icon: "📞",
//   },
// ];

// const stats = [
//   { value: "10+", label: "Years Experience" },
//   { value: "150+", label: "Projects Delivered" },
//   { value: "100%", label: "Client Satisfaction" },
//   { value: "24/7", label: "Support" },
// ];

// const WhyChooseUs = () => {
//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4">

//         {/* Heading */}
//         <div className="text-center mb-14">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//             Why Choose Us
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             We combine technical expertise, innovation, and commitment to
//             deliver IT solutions that drive real business value.
//           </p>
//         </div>

//         {/* Features */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-16">
//           {features.map((item, index) => (
//             <div
//               key={index}
//               className="text-center p-6 rounded-xl border hover:shadow-lg
//                          transition duration-500 hover:-translate-y-2"
//             >
//               <div className="text-4xl mb-4">{item.icon}</div>
//               <h3 className="text-xl font-semibold mb-2">
//                 {item.title}
//               </h3>
//               <p className="text-gray-600 text-sm">
//                 {item.desc}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* Stats */}
//         <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4 text-center">
//           {stats.map((stat, index) => (
//             <div
//               key={index}
//               className="bg-blue-800 text-white py-8 rounded-xl
//                          transform transition duration-500 hover:scale-105"
//             >
//               <h4 className="text-3xl font-bold mb-2">
//                 {stat.value}
//               </h4>
//               <p className="text-sm tracking-wide">
//                 {stat.label}
//               </p>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;


// import React from "react";

// const features = [
//   {
//     title: "Experienced Team",
//     desc: "Our skilled professionals bring years of industry expertise to deliver reliable IT solutions.",
//     icon: "👨‍💻",
//   },
//   {
//     title: "On-Time Delivery",
//     desc: "We follow agile processes to ensure timely project completion without compromising quality.",
//     icon: "⏱️",
//   },
//   {
//     title: "Secure & Scalable",
//     desc: "We build secure, scalable systems that grow with your business needs.",
//     icon: "🔒",
//   },
//   {
//     title: "24/7 Support",
//     desc: "Our dedicated support team is always available to assist you anytime.",
//     icon: "📞",
//   },
// ];

// const WhyChooseUs = () => {
//   return (
//     <section className="py-16 bg-gray-100">
//       <div className="max-w-6xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-8">Why Choose Us</h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
//               <div className="text-5xl mb-4">{feature.icon}</div>
//               <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
//               <p className="text-gray-600">{feature.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WhyChooseUs;




import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaClock, FaLock, FaHeadset } from "react-icons/fa";

const features = [
  {
    title: "Experienced Team",
    desc: "Our skilled professionals bring years of industry expertise to deliver reliable IT solutions.",
    icon: <FaUsers />,
  },
  {
    title: "On-Time Delivery",
    desc: "We follow agile processes to ensure timely project completion without compromising quality.",
    icon: <FaClock />,
  },
  {
    title: "Secure & Scalable",
    desc: "We build secure, scalable systems that grow with your business needs.",
    icon: <FaLock />,
  },
  {
    title: "24/7 Support",
    desc: "Our dedicated support team is always available to assist you anytime.",
    icon: <FaHeadset />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We combine expertise, innovation, and reliability to deliver world-class IT solutions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.08 }}
              className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-2xl transition-all cursor-pointer"
            >
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-blue-800 text-white text-2xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
