// import React from "react";
// import { FaArrowRight } from "react-icons/fa";

// const CTASection = () => {
//   return (
//     <section className="relative bg-blue-800 text-white py-20 px-4">
//       {/* Decorative Shape / Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-blue-900 opacity-95"></div>

//       <div className="relative max-w-7xl mx-auto text-center flex flex-col items-center">
//         <h2 className="text-4xl md:text-5xl font-bold mb-4">
//           Ready to Transform Your Business with Technology?
//         </h2>
//         <p className="text-lg md:text-xl mb-8 max-w-2xl">
//           Partner with us to build scalable, secure, and innovative IT solutions that drive growth and efficiency.
//         </p>

//         <div className="flex flex-col sm:flex-row gap-4">
//           <a
//             href="/contact"
//             className="bg-white text-blue-800 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 flex items-center gap-2"
//           >
//             Get Started <FaArrowRight />
//           </a>
//           <a
//             href="/services"
//             className="border border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white hover:text-blue-800 transition transform hover:-translate-y-1 flex items-center gap-2"
//           >
//             Explore Services <FaArrowRight />
//           </a>
//         </div>
//       </div>

//       {/* Optional: Decorative SVG / Wave at bottom */}
//       <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
//         <svg
//           viewBox="0 0 500 150"
//           preserveAspectRatio="none"
//           className="w-full h-12"
//         >
//           <path
//             d="M0.00,49.98 C150.00,150.00 349.44,-50.00 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
//             style={{ stroke: "none", fill: "#f9fafb" }}
//           ></path>
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default CTASection;




import React from "react";
import { FaArrowRight } from "react-icons/fa";
import ctaBg from "../assets/cta-bg.jpg"; // <-- Use your background image

const CTASection = () => {
  return (
    <section className="relative w-full">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${ctaBg})` }}
      ></div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto text-center flex flex-col items-center py-20 px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Ready to Transform Your Business with Technology?
        </h2>
        <p className="text-lg md:text-xl text-white mb-8 max-w-2xl">
          Partner with us to build scalable, secure, and innovative IT solutions that drive growth and efficiency.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/contact"
            className="bg-white text-blue-800 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 flex items-center gap-2"
          >
            Get Started <FaArrowRight />
          </a>
          <a
            href="/services"
            className="border border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white hover:text-blue-800 transition transform hover:-translate-y-1 flex items-center gap-2"
          >
            Explore Services <FaArrowRight />
          </a>
        </div>
      </div>

      {/* Decorative Wave at Bottom - Adjusted to remove gap */}
      {/* <div className="absolute bottom-[-1px] left-0 w-full overflow-hidden leading-[0] rotate-180">
        <svg
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
          className="w-full h-12"
        >
          <path
            d="M0.00,49.98 C150.00,150.00 349.44,-50.00 500.00,49.98 L500.00,150.00 L0.00,150.00 Z"
            style={{ stroke: "none", fill: "#f9fafb" }}
          ></path>
        </svg>
      </div> */}
    </section>
  );
};

export default CTASection;
