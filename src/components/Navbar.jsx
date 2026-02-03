
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../assets/logo2.png";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-3 py-5 flex justify-between items-center">

//         {/* Logo + Company Name */}
//         <Link to="/" className="flex items-center space-x-1">
//           <img
//             src={logo}
//             alt="A24H IT Solutions"
//             className="h-10 w-auto -mt-2"
//           />
//           <span className="-ml-4.5 text-lg font-bold text-blue-800">
//             24H IT Solutions
//           </span>
//         </Link>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
//           <li><Link to="/" className="hover:text-blue-800">Home</Link></li>
//           <li><Link to="/about" className="hover:text-blue-800">About Us</Link></li>
//           <li><Link to="/services" className="hover:text-blue-800">IT Services</Link></li>
//           <li><Link to="/real-estate" className="hover:text-blue-800">Real Estate</Link></li>
//           <li><Link to="/contact" className="hover:text-blue-800">Contact Us</Link></li>
//         </ul>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-blue-800"
//           onClick={() => setIsOpen(!isOpen)}
//         >
//           <svg
//             className="w-7 h-7"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             {isOpen ? (
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             ) : (
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             )}
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 font-medium text-gray-700">
//           <Link to="/" onClick={() => setIsOpen(false)} className="block">Home</Link>
//           <Link to="/about" onClick={() => setIsOpen(false)} className="block">About Us</Link>
//           <Link to="/services" onClick={() => setIsOpen(false)} className="block">IT Services</Link>
//           <Link to="/real-estate" onClick={() => setIsOpen(false)} className="block">Real Estate</Link>
//           <Link to="/contact" onClick={() => setIsOpen(false)} className="block">Contact Us</Link>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;





import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo5.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`bg-white shadow-md sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="A24H IT Solutions"
            className={`w-auto transition-all duration-300 ${
              scrolled ? "h-10" : "h-14"
            }`}
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
          <li><Link to="/" className="hover:text-blue-800">Home</Link></li>
          <li><Link to="/about" className="hover:text-blue-800">About Us</Link></li>
          <li><Link to="/services" className="hover:text-blue-800">IT Services</Link></li>
          <li><Link to="/real-estate" className="hover:text-blue-800">Real Estate</Link></li>
          <li><Link to="/contact" className="hover:text-blue-800">Contact Us</Link></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-blue-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3 font-medium text-gray-700">
          <Link to="/" onClick={() => setIsOpen(false)} className="block">Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="block">About Us</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} className="block">IT Services</Link>
          <Link to="/real-estate" onClick={() => setIsOpen(false)} className="block">Real Estate</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="block">Contact Us</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
