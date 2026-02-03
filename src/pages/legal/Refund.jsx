import React from "react";

const RefundPolicy = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section
        className="relative text-white py-20 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1603201667230-bd139210db18?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aXQlMjBjb21wYW55fGVufDB8fDB8fHww')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Refund Policy</h1>
          <p className="text-sm md:text-base text-blue-100">
            Last Updated: January 2026
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="flex-grow bg-gray-50 py-12 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-10">
          <p className="text-gray-700 mb-6">
            At <strong>A24H IT Solutions</strong> ("we", "us", "our"), we strive to
            deliver high-quality services and solutions. This Refund Policy
            explains the conditions under which clients may request refunds for
            the services we provide.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            1. Eligibility for Refunds
          </h2>
          <p className="font-medium text-gray-700 mb-2">Refunds are applicable only in the following cases:</p>
          <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
            <li>Services or products have not been delivered within the agreed timeline due to our error.</li>
            <li>A verifiable technical issue prevented delivery or usage of the service.</li>
          </ul>

          <p className="font-medium text-gray-700 mb-2">Non-Refundable Cases:</p>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Custom solutions, software, or services once delivered and accepted by the client.</li>
            <li>Delays caused by incomplete client input or communication.</li>
            <li>Partial usage of services or resources provided.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            2. Refund Request Process
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Submit your refund request via email to <strong>info@yourcompany.com</strong> within 7 days from the date of payment.</li>
            <li>Include your invoice number, service details, and reason for the request.</li>
            <li>Our team will review the request and respond within 3–5 business days.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            3. Refund Approval & Processing
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Approved refunds will be processed using the original payment method.</li>
            <li>Refund processing may take 7–10 business days depending on your bank or payment provider.</li>
            <li>Dhartisofttech reserves the right to partially approve refunds if only part of the service was undelivered or impacted.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">4. Exceptions</h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Services or products delivered according to client specifications are non-refundable.</li>
            <li>Refunds will not be granted for delays caused by factors outside our control, such as internet downtime, client-side technical issues, or force majeure events.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">5. Contact Us</h2>
          <div className="text-gray-700 space-y-1">
            <p>📧 Email: info@yourcompany.com</p>
            <p>
              🏢 Address: Address: 4009 & 4010, 4th Floor, Emerald House, SD Road,
              Secunderabad, Telangana – 500003
            </p>
            <p>📞 Phone: 94749648600</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;
