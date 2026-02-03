import React from "react";

const TermsConditions = () => {
  return (
    <div className="flex flex-col min-h-screen">

      {/* Page Header */}
      <section
        className="relative text-white py-20 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1661324498792-0fe8977062b7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGVybXMlMjAlMjYlMjBDb25kaXRpb25zfGVufDB8fDB8fHww')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Terms & Conditions
          </h1>
          <p className="text-sm md:text-base text-blue-100">
            Last Updated: January 2026
          </p>
        </div>
      </section>


      {/* Content Section */}
      <section className="flex-grow bg-gray-50 py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-10">
          <p className="text-gray-700 mb-6">
            Welcome to <strong>A24H IT Solutions</strong>. By accessing or using our
            website, products, and services, you agree to comply with and be bound
            by these Terms & Conditions. Please read them carefully before using
            our services.
          </p>

          {/* Section 1 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-700 mb-6">
            By using our website or services, you confirm that you are at least 18
            years old and have the legal capacity to enter into this agreement. If
            you do not agree to these terms, please discontinue use immediately.
          </p>

          {/* Section 2 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            2. Use of Services
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>You agree to use our services only for lawful purposes.</li>
            <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
            <li>
              Any misuse of our services, including hacking, unauthorized access,
              or distributing harmful content, is strictly prohibited.
            </li>
          </ul>

          {/* Section 3 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            3. Intellectual Property Rights
          </h2>
          <p className="text-gray-700 mb-6">
            All content, software, designs, trademarks, and logos on this website
            are owned by Dhartisofttech and protected by applicable copyright and
            intellectual property laws. You may not reproduce, copy, distribute,
            or exploit any content without our written consent.
          </p>

          {/* Section 4 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            4. Payments & Billing
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Fees for services are as per the proposal, invoice, or service agreement.</li>
            <li>Payments must be made within the agreed timeline.</li>
            <li>Late or incomplete payments may result in suspension or termination of services.</li>
          </ul>

          {/* Section 5 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">5. Refunds</h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Refunds are subject to our Refund Policy.</li>
            <li>Customized solutions, software, or services once delivered are non-refundable.</li>
          </ul>

          {/* Section 6 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            6. Limitation of Liability
          </h2>
          <p className="text-gray-700 mb-6">
            Dhartisofttech will not be liable for indirect, incidental, or
            consequential damages arising from use of our services. Our liability
            is limited to the amount you paid us for the services in question.
          </p>

          {/* Section 7 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            7. Third-Party Services
          </h2>
          <p className="text-gray-700 mb-6">
            We may integrate third-party tools or services. Dhartisofttech is not
            responsible for their functionality, data handling, or availability.
          </p>

          {/* Section 8 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            8. Termination of Services
          </h2>
          <p className="text-gray-700 mb-6">
            We reserve the right to suspend or terminate your account or access if
            you violate these Terms & Conditions or applicable laws.
          </p>

          {/* Section 9 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            9. Modifications to Terms
          </h2>
          <p className="text-gray-700 mb-6">
            We may update or revise these Terms & Conditions at any time. Changes
            will be posted on this page with a revised "Last Updated" date.
            Continued use of our services constitutes acceptance of those changes.
          </p>

          {/* Section 10 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            10. Governing Law & Jurisdiction
          </h2>
          <p className="text-gray-700 mb-6">
            These Terms & Conditions are governed by the laws of India. Any
            disputes will be subject to the jurisdiction of the courts in
            Hyderabad, Telangana.
          </p>

          {/* Section 11 */}
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            11. Contact Us
          </h2>
          <div className="text-gray-700 space-y-1">
            <p>📧 Email: info@yourcompany.com</p>
            <p>🏢 4009 & 4010, 4th Floor, Emerald House, SD Road, Secunderabad, Telangana – 500003</p>
            <p>📞 Phone: 674363497</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;