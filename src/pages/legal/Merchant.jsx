import React from "react";

const MerchantServiceAgreement = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header */}
      <section
        className="relative text-white py-20 px-4 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1587089879249-87bf7d2972df?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Merchant Service Agreement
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
            This Merchant Service Agreement (“Agreement”) is entered into between
            <strong> A24H IT Solutions</strong> (“Service Provider”, “we”, “us”,
            “our”) and the client (“Merchant”, “you”) for the provision of
            software solutions, IT services, and related support as described in
            the service order or statement of work. By using our services, you
            agree to the terms outlined in this Agreement.
          </p>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            1. Scope of Services
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>A24H IT Solutions will provide the services described in the specific service order, proposal, or statement of work.</li>
            <li>Services may include software development, IT consulting, maintenance, support, or other services as agreed.</li>
            <li>Any additional services requested beyond the agreed scope may require a separate agreement or additional charges.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            2. Merchant Obligations
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Provide complete and accurate business information necessary for service delivery.</li>
            <li>Comply with all applicable laws, regulations, and standards in connection with using our services.</li>
            <li>Ensure timely provision of required inputs, approvals, and communications to enable service delivery.</li>
            <li>Make timely payments as per the agreed terms in the service order or invoice.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            3. Fees and Payment Terms
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>All fees are in Indian Rupees (INR) unless otherwise agreed.</li>
            <li>Payments must be made according to the agreed schedule. Late payments may incur additional charges or suspension of services.</li>
            <li>Taxes applicable under Indian law are the responsibility of the Merchant and will be added to the invoice where applicable.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            4. Intellectual Property Rights
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Dhartisofttech retains all rights to methodologies, tools, and pre-existing IP used in delivering services.</li>
            <li>Upon full payment, ownership of custom deliverables provided to the Merchant will transfer to the Merchant, unless otherwise specified.</li>
            <li>Merchants may not copy, distribute, or use Dhartisofttech’s proprietary tools or software without explicit written permission.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            5. Confidentiality
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Both parties agree to maintain the confidentiality of all non-public business, technical, or financial information received in connection with this Agreement.</li>
            <li>Confidential information may not be disclosed to any third party without prior written consent, except as required by law.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            6. Warranties and Liability
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Dhartisofttech warrants that services will be performed professionally and in accordance with industry standards.</li>
            <li>Liability is limited to direct damages and capped at the total amount paid by the Merchant for the services in question.</li>
            <li>Dhartisofttech is not liable for indirect, incidental, or consequential damages, including lost profits or data.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            7. Term and Termination
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>This Agreement is effective from the date of acceptance and continues until the completion of services or termination.</li>
            <li>Either party may terminate the Agreement with 30 days’ written notice.</li>
            <li>Immediate termination may occur if either party breaches this Agreement or engages in unlawful activities.</li>
            <li>Upon termination, Dhartisofttech will assist in the orderly transition of services and return or securely delete Merchant data as applicable.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            8. Governing Law and Dispute Resolution
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>This Agreement is governed by the laws of India.</li>
            <li>Any disputes shall first be resolved through informal negotiation. If unresolved, disputes shall be referred to arbitration under the Arbitration & Conciliation Act, 1996, in Bengaluru.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            9. Contact Information
          </h2>
          <div className="text-gray-700 space-y-1">
            <p>📧 Email: info@yourcompany.com</p>
            <p>
              🏢 Address: 4009 & 4010, 4th Floor, Emerald House, SD Road,
              Secunderabad, Telangana – 500003
            </p>
            <p>📞 Phone: 9464465600</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MerchantServiceAgreement;
