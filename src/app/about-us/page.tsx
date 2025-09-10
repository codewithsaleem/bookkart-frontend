"use client";
import React from "react";
import Link from "next/link";
import { BookOpen, Users, ShieldCheck } from "lucide-react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
          About Us
        </h1>
        <p className="text-gray-600 text-lg text-center max-w-2xl mx-auto mb-12">
          Welcome to{" "}
          <span className="font-semibold text-primary">BookKart</span>, your
          ultimate destination for buying and selling used books online.
        </p>

        {/* Mission / Community / Commitment */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition duration-300">
            <div className="flex items-center justify-center mb-4">
              <BookOpen className="w-12 h-12 text-blue-500" />
            </div>
            <h2 className="text-xl font-semibold text-center mb-3">
              Our Mission
            </h2>
            <p className="text-gray-600 text-center">
              Making reading accessible to everyone by providing a platform
              where people can easily buy and sell old books.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition duration-300">
            <div className="flex items-center justify-center mb-4">
              <Users className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-xl font-semibold text-center mb-3">
              Our Community
            </h2>
            <p className="text-gray-600 text-center">
              Building a community of book lovers who share their passion while
              promoting eco-friendly practices.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition duration-300">
            <div className="flex items-center justify-center mb-4">
              <ShieldCheck className="w-12 h-12 text-purple-500" />
            </div>
            <h2 className="text-xl font-semibold text-center mb-3">
              Our Commitment
            </h2>
            <p className="text-gray-600 text-center">
              We ensure secure transactions and complete customer satisfaction
              at every step.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <section className="py-16 bg-white rounded-xl shadow-md mb-16">
          <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
            Why Choose BookKart?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
            {[
              {
                icon: "📚",
                title: "Wide Selection",
                desc: "Thousands of used books at your fingertips.",
              },
              {
                icon: "📝",
                title: "Easy Listing",
                desc: "Sell your old books in just a few clicks.",
              },
              {
                icon: "🔒",
                title: "Secure Transactions",
                desc: "Safe payment methods ensure peace of mind.",
              },
              {
                icon: "🤝",
                title: "Community Driven",
                desc: "Join a passionate community of readers & sellers.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-100 rounded-lg p-6 shadow hover:shadow-lg transition duration-300 text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Images */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <img
            src="/images/book1.jpg"
            alt="Books"
            className="w-full rounded-lg shadow-md hover:scale-105 transition-transform"
          />
          <img
            src="/images/book2.jpg"
            alt="Reading"
            className="w-full rounded-lg shadow-md hover:scale-105 transition-transform"
          />
        </div>

        {/* CTA */}
        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          Join Us Today!
        </h2>
        <p className="text-gray-600 text-lg text-center mb-8 max-w-xl mx-auto">
          Sign up now to start buying and selling your favorite books on{" "}
          <span className="font-semibold text-primary">BookKart</span>.
        </p>
        <div className="flex justify-center">
          <Link
            href="/"
            className="bg-yellow-500 text-gray-800 px-8 py-3 rounded-lg font-medium hover:bg-yellow-600 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
