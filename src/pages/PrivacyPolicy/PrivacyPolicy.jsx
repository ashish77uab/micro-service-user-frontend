import { useState } from "react";
import { Home, ArrowLeft } from "lucide-react";
import CustomButton from "../../components/common/CustomButton/CustomButton";
import { useNavigate } from "react-router-dom";

const TermsAndConditions = () => {
  const [loading] = useState(false);
  const navite = useNavigate();
  const cmsData = {
    title: "Privacy Policy",
    content: `
      <div class="space-y-6">
        <section>
          <h2 class="text-2xl font-semibold mb-4">Introduction</h2>
          <p class="text-gray-to-white-700 mb-4">
            Welcome to our Privacy Policy page. This document outlines how we collect, 
            use, and protect your personal information when you use our services.
          </p>
          <p class="text-gray-to-white-700">
            We are committed to protecting your privacy and ensuring that your personal 
            data is handled in accordance with applicable data protection laws.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-semibold mb-4">Information We Collect</h2>
          <p class="text-gray-to-white-700 mb-3">We collect various types of information, including:</p>
          <ul class="list-disc list-inside space-y-2 text-gray-to-white-700 ml-4">
            <li>Personal identification information (name, email address, phone number)</li>
            <li>Usage data and analytics</li>
            <li>Cookies and tracking technologies</li>
            <li>Payment and billing information</li>
          </ul>
        </section>

        <section>
          <h2 class="text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p class="text-gray-to-white-700 mb-3">Your information is used for the following purposes:</p>
          <ul class="list-disc list-inside space-y-2 text-gray-to-white-700 ml-4">
            <li>To provide and maintain our services</li>
            <li>To notify you about changes to our services</li>
            <li>To provide customer support</li>
            <li>To gather analysis or valuable information to improve our services</li>
            <li>To monitor the usage of our services</li>
          </ul>
        </section>

        <section>
          <h2 class="text-2xl font-semibold mb-4">Data Security</h2>
          <p class="text-gray-to-white-700 mb-4">
            We implement appropriate technical and organizational security measures to 
            protect your personal data against unauthorized access, alteration, disclosure, 
            or destruction.
          </p>
          <p class="text-gray-to-white-700">
            However, please note that no method of transmission over the Internet or 
            electronic storage is 100% secure.
          </p>
        </section>

        <section>
          <h2 class="text-2xl font-semibold mb-4">Your Rights</h2>
          <p class="text-gray-to-white-700 mb-3">You have the right to:</p>
          <ul class="list-disc list-inside space-y-2 text-gray-to-white-700 ml-4">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Object to processing of your data</li>
            <li>Request data portability</li>
          </ul>
        </section>

        <section>
          <h2 class="text-2xl font-semibold mb-4">Contact Us</h2>
          <p class="text-gray-to-white-700">
            If you have any questions about this Privacy Policy, please contact us at 
            <a href="mailto:privacy@example.com" class="text-blue-600 hover:underline">
              privacy@example.com
            </a>
          </p>
        </section>
      </div>
    `,
  };

  const handleGoBack = () => {
    navite("/");
  };

  return (
    <div className="min-h-screen bg-profile-pages">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-8xl mx-auto">
          <CustomButton
            onClick={handleGoBack}
            className="flex flex-row !min-w-4 !min-h-4 items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors"
          >
            <ArrowLeft size={32} color="#35C5CD" />
          </CustomButton>
          <div className="bg-card rounded-lg shadow-sm">
            <div className="border-b p-6">
              <h1 className="text-3xl font-bold text-gray-to-white-900">
                {cmsData.title}
              </h1>
            </div>
            <div className="p-6">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <div
                  className="prose prose-lg max-w-none"
                  dangerouslySetInnerHTML={{ __html: cmsData.content }}
                />
              )}
            </div>
          </div>
          <div className="mt-8 bg-card rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-to-white-900">
              Other Pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {["Terms of Service", "Cookie Policy", "About Us", "Contact"].map(
                (page) => (
                  <button
                    key={page}
                    className="text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-border hover:bg-state-hover transition-colors"
                  >
                    <span className="text-gray-to-white-700 font-medium">{page}</span>
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
