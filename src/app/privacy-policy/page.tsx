"use client";
import React from "react";
import { ShieldCheck, FileText, Lock, RefreshCcw, Mail } from "lucide-react";

const PrivacyPolicy = () => {
  const policies = [
    {
      icon: <FileText className="w-12 h-12 text-indigo-500" />,
      title: "Information We Collect",
      description:
        "We collect information when you register or place an order. This includes your name, email, mailing address, phone number, and payment details.",
    },
    {
      icon: <ShieldCheck className="w-12 h-12 text-indigo-500" />,
      title: "How We Use Your Information",
      description:
        "Your information helps us process transactions, improve our services, and send updates about your orders or new products.",
    },
    {
      icon: <Lock className="w-12 h-12 text-indigo-500" />,
      title: "Sharing Your Information",
      description:
        "We do not sell or trade your personal data. Your information is only shared with trusted third parties for order fulfillment and legal compliance.",
    },
    {
      icon: <ShieldCheck className="w-12 h-12 text-indigo-500" />,
      title: "Security of Your Information",
      description:
        "We implement strong security measures to protect your personal data during order processing and account management.",
    },
    {
      icon: <RefreshCcw className="w-12 h-12 text-indigo-500" />,
      title: "Changes to Our Privacy Policy",
      description:
        "We may update this privacy policy from time to time. Any major changes will be communicated via email or site notifications.",
    },
    {
      icon: <Mail className="w-12 h-12 text-indigo-500" />,
      title: "Contact Us",
      description:
        "For questions about this privacy policy, contact us at saleem30051999@gmail.com.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-6">Privacy Policy</h1>
        <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          At BookKart, we are committed to protecting your privacy. Here’s how
          we collect, use, and safeguard your information.
        </p>

        {/* Policy Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {policies.map((policy, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105"
            >
              <div className="flex items-center justify-center mb-4">
                {policy.icon}
              </div>
              <h2 className="text-xl font-semibold text-center mb-2">
                {policy.title}
              </h2>
              <p className="text-gray-600 text-center">{policy.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
