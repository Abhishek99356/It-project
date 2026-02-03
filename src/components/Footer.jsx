import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 ">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">

        {/* Company Info */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-2">
            A24H IT Solutions Pvt Ltd
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Software Services & E-Commerce Solutions
          </p>

          {/* Social Media */}
          <div className="flex space-x-4">
            <a
              href="#"
              className="p-2 bg-blue-800 rounded-full hover:bg-blue-900 transition"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-white text-sm" />
            </a>
            <a
              href="#"
              className="p-2 bg-blue-800 rounded-full hover:bg-blue-900 transition"
              aria-label="Instagram"
            >
              <FaInstagram className="text-white text-sm" />
            </a>
            <a
              href="#"
              className="p-2 bg-blue-800 rounded-full hover:bg-blue-900 transition"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="text-white text-sm" />
            </a>
            <a
              href="#"
              className="p-2 bg-blue-800 rounded-full hover:bg-blue-900 transition"
              aria-label="Twitter"
            >
              <FaTwitter className="text-white text-sm" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/">Home</Link></li>
            <li><Link className="hover:text-white" to="/about">About Us</Link></li>
            <li><Link className="hover:text-white" to="/services">IT Services</Link></li>
            <li><Link className="hover:text-white" to="/real-estate">Real Estate</Link></li>
            <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Legal Policy</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/legal">Legal & Compliance</Link></li>
            <li><Link className="hover:text-white" to="/terms">Terms & Conditions</Link></li>
            <li><Link className="hover:text-white" to="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white" to="/refund">Refund Policy</Link></li>
            <li><Link className="hover:text-white" to="/merchant">Merchant Service Agreement</Link></li>
            
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="text-center text-sm border-t border-gray-700 py-4 text-gray-400">
        © {new Date().getFullYear()} A24H IT Solutions Pvt Ltd. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
