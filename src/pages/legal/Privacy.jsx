import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section
        className="relative text-white py-20 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/1964515407/photo/cyber-security-and-data-protection-businessman-using-laptop-and-tablet-internet-network.webp?a=1&b=1&s=612x612&w=0&k=20&c=daQbzhhkWUOJuvf29vYLXr9_XrixOhK4GXuEV49khSE=')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-sm md:text-base text-blue-100">
            Last Updated: January 2026
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="flex-grow bg-gray-50 py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-10">
          <p className="text-gray-700 mb-6">
            At <strong>A24H IT Solutions</strong> ("we", "us", "our"), your
            privacy is important to us. This Privacy Policy explains how we
            collect, use, and protect your personal information when you access
            our website, products, and services. By using our services, you agree
            to the terms outlined in this policy.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            1. Information We Collect
          </h2>
          <p className="font-medium text-gray-700 mb-2">Personal Information:</p>
          <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
            <li>Name, email address, phone number</li>
            <li>Company or organization details</li>
            <li>Payment information for services</li>
          </ul>
          <p className="font-medium text-gray-700 mb-2">Non-Personal Information:</p>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>IP address, browser type, device type</li>
            <li>Usage data such as pages visited, time spent on the website</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            2. How We Use Information
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Provide, manage, and improve our services</li>
            <li>Process payments and manage accounts</li>
            <li>Respond to inquiries and provide customer support</li>
            <li>Send updates, promotional offers, or newsletters (with consent)</li>
            <li>Ensure compliance with applicable laws and regulations</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            3. Data Protection
          </h2>
          <p className="text-gray-700 mb-6">
            We implement industry-standard security measures to protect your
            personal information from unauthorized access, alteration,
            disclosure, or destruction. While we strive to protect your data, no
            method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            4. Sharing of Information
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>With trusted service providers for operational purposes</li>
            <li>When required by law or regulatory authorities</li>
            <li>
              To protect the rights, property, or safety of Dhartisofttech and its
              users
            </li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            5. Cookies & Tracking
          </h2>
          <p className="text-gray-700 mb-6">
            We use cookies to enhance your browsing experience and understand
            user behavior. You may choose to disable cookies in your browser
            settings, but some features of our website may not function properly.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">6. Your Rights</h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Access the personal data we hold about you</li>
            <li>Request correction or deletion of your personal information</li>
            <li>Opt out of promotional communications</li>
          </ul>
          <p className="text-gray-700 mb-6">
            To exercise these rights, please contact us at
            <strong> info@yourcompany.com</strong>.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            7. Third-Party Links
          </h2>
          <p className="text-gray-700 mb-6">
            Our website may include links to third-party websites. We are not
            responsible for the privacy practices or content of these sites. We
            encourage you to review their privacy policies before providing any
            information.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            8. Children’s Privacy
          </h2>
          <p className="text-gray-700 mb-6">
            Our services are not intended for children under 18 years. We do not
            knowingly collect personal information from minors.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            9. Changes to This Policy
          </h2>
          <p className="text-gray-700 mb-6">
            We may update this Privacy Policy periodically. Changes will be
            posted on this page with the “Last Updated” date. Continued use of
            our services constitutes acceptance of these changes.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">10. Contact Us</h2>
          <div className="text-gray-700 space-y-1">
            <p>📧 Email: info@yourcompany.com</p>
            <p>
              🏢 Address: 4009 & 4010, 4th Floor, Emerald House, SD Road,
              Secunderabad, Telangana – 500003
            </p>
            <p>📞 Phone: 94749648600</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;