// import { Link } from "react-router-dom";

// const services = [
//   {
//     title: "Software Development",
//     desc: "Scalable and secure applications tailored to your business needs.",
//     image: "/services/software.jpg",
//   },
//   {
//     title: "Cloud Solutions",
//     desc: "Reliable cloud infrastructure for seamless storage & operations.",
//     image: "/services/cloud.jpg",
//   },
//   {
//     title: "Cybersecurity Services",
//     desc: "Protect your business with advanced security measures.",
//     image: "/services/security.jpg",
//   },
//   {
//     title: "AI & Automation",
//     desc: "Intelligent systems to streamline business processes.",
//     image: "/services/ai.jpg",
//   },
//   {
//     title: "IT Consulting",
//     desc: "Expert guidance to navigate the evolving tech landscape.",
//     image: "/services/consulting.jpg",
//   },
//   {
//     title: "E-Commerce Solutions",
//     desc: "Build and scale high-performing online stores.",
//     image: "/services/ecommerce.jpg",
//   },
// ];

// const ServicesSection = () => {
//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4">

//         {/* Heading */}
//         <div className="text-center mb-14">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
//             Our Services
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             We provide end-to-end IT services to help businesses innovate,
//             scale, and stay secure in the digital era.
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//   {services.map((service, index) => (
//     <Link
//       to="/services"
//       key={index}
//       className="group relative h-72 rounded-xl overflow-hidden shadow-lg block"
//     >
//       {/* Background Image */}
//       <div
//         className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
//         style={{ backgroundImage: `url(${service.image})` }}
//       ></div>

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/65"></div>

//       {/* Content */}
//       <div className="relative z-10 h-full flex flex-col justify-end p-6">
//         <h3 className="text-xl font-semibold text-white mb-2">
//           {service.title}
//         </h3>
//         <p className="text-gray-200 text-sm">
//           {service.desc}
//         </p>
//       </div>
//     </Link>
//   ))}
// </div>


//       </div>
//     </section>
//   );
// };

// export default ServicesSection;




import { Link } from "react-router-dom";

const services = [
  {
    title: "Software Development",
    desc: "Scalable and secure applications tailored to your business needs.",
    image: "/services/software.jpg",
  },
  {
    title: "Cloud Solutions",
    desc: "Reliable cloud infrastructure for seamless storage & operations.",
    image: "/services/cloud.jpg",
  },
  {
    title: "Cybersecurity Services",
    desc: "Protect your business with advanced security measures.",
    image: "/services/security.jpg",
  },
  {
    title: "AI & Automation",
    desc: "Intelligent systems to streamline business processes.",
    image: "/services/ai.jpg",
  },
  {
    title: "IT Consulting",
    desc: "Expert guidance to navigate the evolving tech landscape.",
    image: "/services/consulting.jpg",
  },
  {
    title: "E-Commerce Solutions",
    desc: "Build and scale high-performing online stores.",
    image: "/services/ecommerce.jpg",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide end-to-end IT services to help businesses innovate,
            scale, and stay secure in the digital era.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative h-72 rounded-xl overflow-hidden shadow-lg"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              ></div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/65"></div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-200 text-sm">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Services Button */}
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-block bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            View All Services
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
