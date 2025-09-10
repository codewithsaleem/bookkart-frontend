"use client";
import React from "react";
import { CheckCircle, User, BookOpen, RefreshCcw, Mail } from "lucide-react";

const TermsOfUse = () => {
  const terms = [
    {
      icon: <CheckCircle className="w-12 h-12 text-blue-500" />,
      title: "Acceptance of Terms",
      description:
        "By accessing this website, you agree to comply with and be bound by these Terms of Use. If you disagree with any part, please do not use our services.",
    },
    {
      icon: <User className="w-12 h-12 text-blue-500" />,
      title: "User Responsibilities",
      description:
        "You are responsible for maintaining the confidentiality of your account and ensuring all activities under your account comply with our policies.",
    },
    {
      icon: <BookOpen className="w-12 h-12 text-blue-500" />,
      title: "Selling Books",
      description:
        "Sellers must provide accurate and complete information about books listed on BookKart. Misrepresentation may result in account suspension.",
    },
    {
      icon: <RefreshCcw className="w-12 h-12 text-blue-500" />,
      title: "Changes to Terms",
      description:
        "We may update these terms periodically. Any updates will take effect immediately upon being posted on our website.",
    },
    {
      icon: <Mail className="w-12 h-12 text-blue-500" />,
      title: "Contact Us",
      description:
        "If you have questions or concerns regarding these terms, please reach out to us at saleem30051999@gmail.com.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-6">Terms of Use</h1>
        <p className="text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Welcome to BookKart! These terms and conditions outline the rules and
          regulations for using our website and services.
        </p>

        {/* Terms Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {terms.map((term, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 transition-transform transform hover:scale-105"
            >
              <div className="flex items-center justify-center mb-4">
                {term.icon}
              </div>
              <h2 className="text-xl font-semibold text-center mb-2">
                {term.title}
              </h2>
              <p className="text-gray-600 text-center">{term.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
