


// import React from "react";
// import serviceHero from "../assets/service-hero.jpg";
// import service1 from "../assets/service1.jpg";
// import service2 from "../assets/service2.jpg";
// import service3 from "../assets/service3.jpg";
// import service4 from "../assets/service4.jpg";
// import service5 from "../assets/service5.jpg";
// import service6 from "../assets/service6.jpg";

// const services = [
//   {
//     title: "Software Development",
//     desc: "We build scalable and secure applications tailored to your business needs. Our developers follow industry best practices to deliver robust software solutions that grow with your business. From web apps to enterprise systems, we ensure high performance and maintainability.",
//     img: service1,
//   },
//   {
//     title: "Cloud Solutions",
//     desc: "Reliable cloud infrastructure for seamless storage and operations. We help you migrate, optimize, and manage cloud platforms, ensuring scalability, reliability, and cost-effectiveness. Our cloud solutions empower your business to be agile and future-ready.",
//     img: service2,
//   },
//   {
//     title: "Cybersecurity Services",
//     desc: "Protect your business with advanced security measures including threat detection, risk assessment, and secure system integration. Our cybersecurity solutions ensure that your data and systems remain safe from evolving threats.",
//     img: service3,
//   },
//   {
//     title: "AI & Automation",
//     desc: "Intelligent systems to streamline business processes, reduce human error, and enhance productivity. We implement AI-driven solutions that automate repetitive tasks and provide actionable insights for better decision-making.",
//     img: service4,
//   },
//   {
//     title: "IT Consulting",
//     desc: "Expert guidance to navigate the evolving tech landscape. We provide strategic insights and technology solutions tailored to your business goals, helping you make informed decisions and implement effective IT strategies.",
//     img: service5,
//   },
//   {
//     title: "E-Commerce Solutions",
//     desc: "Build and scale high-performing online stores with seamless user experience, secure payment integration, and optimized performance. Our e-commerce solutions help you grow your digital sales and reach new markets efficiently.",
//     img: service6,
//   },
// ];

// const ServicesPage = () => {
//   return (
//     <div className="w-full">
//       {/* Hero Section */}
//       <section
//         className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
//         style={{ backgroundImage: `url(${serviceHero})` }}
//       >
//         <div className="absolute inset-0 bg-black/60 z-10"></div>
//         <div className="relative z-20 text-center px-4">
//           <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
//             Our Services
//           </h1>
//           <p className="text-lg md:text-xl text-white">
//             Empowering Businesses with Cutting-Edge IT Solutions
//           </p>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-6xl mx-auto space-y-20">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className={`flex flex-col md:flex-row items-center gap-12 px-4 ${
//                 index % 2 !== 0 ? "md:flex-row-reverse" : ""
//               }`}
//             >
//               {/* Image */}
//               <div className="md:w-1/2 w-full">
//                 <div className="w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden shadow-lg">
//                   <img
//                     src={service.img}
//                     alt={service.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>

//               {/* Text */}
//               <div className="md:w-1/2 w-full">
//                 <h3 className="text-4xl font-bold text-gray-800 mb-6">
//                   {service.title}
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   {service.desc}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default ServicesPage;



// import React from "react";
// import serviceHero from "../assets/service-hero.jpg";
// import service1 from "../assets/service1.jpg";
// import service2 from "../assets/service2.jpg";
// import service3 from "../assets/service3.jpg";
// import service4 from "../assets/service4.jpg";
// import service5 from "../assets/service5.jpg";
// import service6 from "../assets/service6.jpg";

// const services = [
//   {
//     title: "Custom Software Development",
//     desc: "We develop custom, scalable, and secure software solutions tailored to your business. Our applications integrate seamlessly with your existing infrastructure for smooth operations. We focus on automation, performance, and user experience to enhance efficiency. Whether it’s a web, desktop, or mobile application, we ensure cutting-edge functionality. Stay ahead with robust, future-ready software designed for growth.",
//     img: service1,
//   },
//   {
//     title: "Cloud Computing & Migration",
//     desc: "Move your business to the cloud with scalable, flexible, and secure solutions. We handle migration, deployment, and optimization to enhance performance and efficiency. Benefit from cost-effective cloud storage, remote accessibility, and improved collaboration across AWS, Azure, Google Cloud, and private cloud infrastructures.",
//     img: service2,
//   },
//   {
//     title: "Cybersecurity Services",
//     desc: "Safeguard your business from cyber threats, data breaches, and vulnerabilities. Our services include firewall protection, threat detection, encryption, compliance assurance, and real-time monitoring to keep your IT infrastructure secure and resilient.",
//     img: service3,
//   },
//   {
//     title: "AI & Automation Solutions",
//     desc: "Enhance operations with AI-powered automation, chatbots, predictive analytics, and intelligent workflows. Automate repetitive tasks, reduce errors, and gain valuable insights to boost productivity and smarter decision-making.",
//     img: service4,
//   },
//   {
//     title: "IT Infrastructure Management",
//     desc: "Ensure seamless operations with fully managed IT infrastructure services. We provide network management, cloud operations, data center optimization, 24/7 monitoring, proactive maintenance, and security updates.",
//     img: service5,
//   },
//   {
//     title: "Web & Mobile App Development",
//     desc: "Create responsive, high-performance websites and mobile applications with intuitive UI/UX, secure architecture, and scalable design. Our solutions are optimized for Android, iOS, and cross-platform performance.",
//     img: service6,
//   },
//   {
//     title: "IT Consulting & Digital Transformation",
//     desc: "Transform your business with expert IT consulting and digital strategies. We analyze your current systems and implement scalable, cost-effective technology solutions to modernize and optimize operations.",
//     img: service1,
//   },
//   {
//     title: "Data Analytics & Business Intelligence",
//     desc: "Convert raw data into meaningful insights with AI-powered analytics, dashboards, and reporting tools. Make smarter decisions using forecasting, performance tracking, and real-time business intelligence.",
//     img: service2,
//   },
//   {
//     title: "DevOps & IT Automation",
//     desc: "Accelerate software delivery using DevOps practices, CI/CD pipelines, cloud automation, containerization, and real-time monitoring. Improve collaboration, scalability, and operational efficiency.",
//     img: service3,
//   },
// ];

// const ServicesPage = () => {
//   return (
//     <div className="w-full">

//       {/* Hero Section */}
//       <section
//         className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
//         style={{ backgroundImage: `url(${serviceHero})` }}
//       >
//         <div className="absolute inset-0 bg-black/60"></div>
//         <div className="relative text-center px-4">
//           <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
//             Our Services
//           </h1>
//           <p className="text-lg md:text-xl text-gray-200">
//             Empowering Businesses with Next-Gen IT Solutions
//           </p>
//         </div>
//       </section>

//       {/* Intro Section */}
//       <section className="py-16 bg-white">
//         <div className="max-w-4xl mx-auto px-4 text-center">
//           <h2 className="text-3xl font-bold text-gray-800 mb-6">
//             Empowering Businesses with Next-Gen IT Solutions
//           </h2>
//           <p className="text-gray-600 leading-relaxed text-lg">
//             At <span className="font-semibold text-blue-800">A24H IT Solutions</span>, we provide cutting-edge IT solutions
//             that drive innovation, efficiency, and digital transformation. Our expertise spans across software
//             development, cloud computing, cybersecurity, AI-driven automation, and IT consulting—ensuring businesses
//             stay secure, scalable, and future-ready in today’s digital landscape.
//           </p>
//         </div>
//       </section>

//       {/* Services Section */}
//       <section className="py-20 bg-gray-50">
//         <div className="max-w-6xl mx-auto space-y-24">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className={`flex flex-col md:flex-row items-center gap-12 px-4 ${
//                 index % 2 !== 0 ? "md:flex-row-reverse" : ""
//               }`}
//             >
//               {/* Image */}
//               <div className="md:w-1/2 w-full">
//                 <div className="w-full h-[220px] md:h-[300px] rounded-xl overflow-hidden shadow-lg">
//                   <img
//                     src={service.img}
//                     alt={service.title}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="md:w-1/2 w-full">
//                 <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
//                   {service.title}
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   {service.desc}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//     </div>
//   );
// };

// export default ServicesPage;



import React from "react";
import serviceHero from "../assets/service-hero.jpg";
import service1 from "../assets/service1.jpg";
import service2 from "../assets/service2.jpg";
import service3 from "../assets/service3.jpg";
import service4 from "../assets/service4.jpg";
import service5 from "../assets/service5.jpg";
import service9 from "../assets/service9.jpg";
import service7 from "../assets/service7.jpg";
import service8 from "../assets/service8.jpg";
import service10 from "../assets/service10.jpg";

import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const services = [
  {
    title: "Custom Software Development",
    desc: "We develop custom, scalable, and secure software solutions tailored to your business. Our applications integrate seamlessly with your existing infrastructure for smooth operations. We focus on automation, performance, and user experience to enhance efficiency.",
    img: service1,
  },
  {
    title: "Cloud Computing & Migration",
    desc: "Move your business to the cloud with scalable, flexible, and secure solutions across AWS, Azure, Google Cloud, and private cloud infrastructures.",
    img: service2,
  },
  {
    title: "Cybersecurity Services",
    desc: "Safeguard your business from cyber threats with firewall protection, threat detection, encryption, compliance assurance, and real-time monitoring.",
    img: service3,
  },
  {
    title: "AI & Automation Solutions",
    desc: "Enhance operations with AI-powered automation, predictive analytics, and intelligent workflows to boost productivity and decision-making.",
    img: service4,
  },
  {
    title: "IT Infrastructure Management",
    desc: "Ensure seamless operations with fully managed IT infrastructure services including 24/7 monitoring, maintenance, and optimization.",
    img: service5,
  },
  {
    title: "Web & Mobile App Development",
    desc: "Create responsive, high-performance websites and mobile applications optimized for Android, iOS, and cross-platform use.",
    img: service9,
  },
  {
    title: "IT Consulting & Digital Transformation",
    desc: "Transform your business with expert IT consulting and scalable digital strategies tailored to your goals.",
    img: service7,
  },
  {
    title: "Data Analytics & Business Intelligence",
    desc: "Convert raw data into meaningful insights using AI-powered analytics, dashboards, and reporting tools.",
    img: service8,
  },
  {
    title: "DevOps & IT Automation",
    desc: "Accelerate software delivery using DevOps practices, CI/CD pipelines, cloud automation, and real-time monitoring.",
    img: service10,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Analysis",
    desc: "Understanding business goals, technical requirements, and feasibility.",
    icon: <Search className="w-6 h-6" />,
  },
  {
    step: "02",
    title: "Planning & Strategy",
    desc: "Defining architecture, milestones, timelines, and execution roadmap.",
    icon: <ClipboardList className="w-6 h-6" />,
  },
  {
    step: "03",
    title: "UI/UX Design",
    desc: "Creating intuitive, user-centric designs and interactive prototypes.",
    icon: <PenTool className="w-6 h-6" />,
  },
  {
    step: "04",
    title: "Development",
    desc: "Building scalable, secure, and high-performance applications.",
    icon: <Code2 className="w-6 h-6" />,
  },
  {
    step: "05",
    title: "Testing & Security",
    desc: "Rigorous testing, optimization, and security validation.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    step: "06",
    title: "Deployment & Support",
    desc: "Smooth deployment with continuous monitoring and support.",
    icon: <Rocket className="w-6 h-6" />,
  },
];

const ServicesPage = () => {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${serviceHero})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Empowering Businesses with Next-Gen IT Solutions
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Empowering Businesses with Next-Gen IT Solutions
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            At <span className="font-semibold text-blue-800">A24H IT Solutions</span>, we deliver innovative, scalable,
            and secure IT services that enable digital transformation and long-term growth.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto space-y-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-12 px-4 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="md:w-1/2 w-full">
                <div className="w-full h-[220px] md:h-[300px] rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="md:w-1/2 w-full">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Our Process
      </h2>
      <p className="text-gray-600 max-w-3xl mx-auto">
        A structured and transparent approach to deliver enterprise-grade IT solutions.
      </p>
    </div>

    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {processSteps.map((item, index) => (
        <div
          key={index}
          className="group bg-gray-50 rounded-2xl p-8 text-center 
                     shadow-md transition-all duration-300
                     hover:shadow-xl hover:-translate-y-2 hover:scale-105"
        >
          {/* Icon */}
          <div
            className="flex items-center justify-center w-16 h-16 mx-auto 
                       rounded-full bg-blue-100 mb-5
                       transition-colors duration-300
                       group-hover:bg-blue-800"
          >
            <div className="text-blue-800 group-hover:text-white text-2xl">
              {item.icon}
            </div>
          </div>

          {/* Step */}
          <span className="text-blue-800 font-semibold text-sm tracking-wide">
            STEP {item.step}
          </span>

          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-800 mt-2 mb-3">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


    </div>
  );
};

export default ServicesPage;
