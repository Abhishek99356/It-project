
import { Link } from "react-router-dom";
import heroImage from "../assets/hero3.jpg";

const Hero = () => {
  return (
    <section
      className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] flex items-center"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Smart IT Solutions <br />
              That Drive Digital Growth
          </h1>

          <p className="text-gray-200 mb-8">
            Empowering businesses with reliable IT services, software
            development, and e-commerce solutions.
          </p>

          <Link
            to="/contact"
            className="inline-block bg-blue-800 hover:bg-blue-900 text-white px-6 py-3 rounded-md transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;