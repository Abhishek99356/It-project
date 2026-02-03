import { motion } from "framer-motion";

export default function LegalCompliance() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative text-white py-20 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/1562426503/photo/legal-advice-concept-on-virtual-screen.webp?a=1&b=1&s=612x612&w=0&k=20&c=fmh5gazuo2l6sPXkSgGbeyFxOFlO7s9PzmfPAtFWgm8=')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative text-center text-white px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Legal & Compliance
          </h1>
          <p className="text-sm md:text-base text-blue-100 max-w-2xl mx-auto">
            Transparency, accountability, and compliance at Dhartisofttech
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-700 leading-relaxed mb-6">
            At <strong>A24H IT Solutions</strong>, we are committed to building trust
            with our clients, partners, and users by maintaining the highest
            standards of legal and regulatory compliance. This page outlines our
            responsibilities, your rights, and the policies that govern our
            services.
          </p>
        </motion.div>

        {/* Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-semibold  mb-4">
            Our Commitment
          </h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>
              <strong>Transparency:</strong> Clear communication of service terms
              and client obligations.
            </li>
            <li>
              <strong>Accountability:</strong> Adherence to applicable Indian laws
              and global best practices.
            </li>
            <li>
              <strong>Data Protection:</strong> Strong safeguards to protect
              personal and business data.
            </li>
            <li>
              <strong>Fair Business Practices:</strong> Ethical service delivery
              and honest dispute resolution.
            </li>
          </ul>
        </motion.div>

        {/* Key Policies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-semibold mb-4">
            Key Policies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold">Terms & Conditions</h3>
              <p className="text-sm text-gray-600">
                Rules and guidelines for using our website and services.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold">Privacy Policy</h3>
              <p className="text-sm text-gray-600">
                How we collect, use, and protect personal information.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold">Refund Policy</h3>
              <p className="text-sm text-gray-600">
                Conditions under which refunds may be requested.
              </p>
            </div>
            <div className="border rounded-lg p-4 bg-gray-50">
              <h3 className="font-semibold">Merchant Service Agreement</h3>
              <p className="text-sm text-gray-600">
                Legal framework governing merchant service usage.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Compliance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-2xl font-semibold  mb-4">
            Compliance with Laws
          </h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>Information Technology Act, 2000 (India)</li>
            <li>Digital Personal Data Protection (DPDP) Act, 2023</li>
            <li>Applicable financial & consumer protection regulations</li>
            <li>GDPR and relevant global standards (for international clients)</li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-blue-50 p-6 rounded-lg"
        >
          <h2 className="text-xl font-semibold mb-2">
            Contact Us
          </h2>
          <p className="text-gray-700 text-sm mb-1">
            📧 Email: info@yourcompany.com
          </p>
          <p className="text-gray-700 text-sm mb-1">
            🏢 Address: 4009 & 4010, 4th Floor, Emerald House, SD Road,
              Secunderabad, Telangana – 500003
          </p>
          <p className="text-gray-700 text-sm">📞 Phone: 9491674700</p>
        </motion.div>
      </section>
    </div>
  );
}
