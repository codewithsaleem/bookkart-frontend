// src/app/help/page.tsx
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FaQuestionCircle,
  FaLifeRing,
  FaComments,
  FaPhoneAlt,
} from "react-icons/fa";

const helpItems = [
  {
    title: "FAQs",
    description: "Find answers to the most frequently asked questions.",
    icon: <FaQuestionCircle className="text-blue-500 text-4xl" />,
  },
  {
    title: "Customer Support",
    description: "Reach out to our support team for personalized assistance.",
    icon: <FaLifeRing className="text-green-500 text-4xl" />,
  },
  {
    title: "Live Chat",
    description: "Chat with us in real time for quick problem-solving.",
    icon: <FaComments className="text-purple-500 text-4xl" />,
  },
  {
    title: "Call Us",
    description: "Talk to our experts directly via phone support.",
    icon: <FaPhoneAlt className="text-red-500 text-4xl" />,
  },
];

const HelpPage = () => {
  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Help & Support</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {helpItems.map((item, index) => (
          <Card
            key={index}
            className="rounded-2xl shadow-lg hover:shadow-xl transition-transform transform hover:scale-105 cursor-pointer"
          >
            <CardHeader className="flex flex-col items-center text-center">
              {item.icon}
              <CardTitle className="mt-3 text-xl font-semibold">
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm text-center">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HelpPage;
