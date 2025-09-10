"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
      <Card className="w-full max-w-4xl bg-gray-800 shadow-lg rounded-2xl">
        <CardContent className="p-8">
          {/* Heading */}
          <h1 className="text-3xl font-bold mb-6 text-center">Contact Us</h1>
          <p className="text-gray-400 text-center mb-10">
            Have questions or need support? Feel free to reach out to us.
          </p>

          {/* Contact Info Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-10 text-center">
            <div className="flex flex-col items-center gap-2">
              <Mail className="w-6 h-6 text-indigo-400" />
              <p className="text-gray-300">Email</p>
              <Link
                href="mailto:saleem30051999@gmail.com"
                className="hover:text-indigo-400"
              >
                saleem30051999@gmail.com
              </Link>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Phone className="w-6 h-6 text-indigo-400" />
              <p className="text-gray-300">Phone</p>
              <Link href="tel:+919838302220" className="hover:text-indigo-400">
                +91 9838302220
              </Link>
            </div>
            <div className="flex flex-col items-center gap-2">
              <MapPin className="w-6 h-6 text-indigo-400" />
              <p className="text-gray-300">Address</p>
              <span className="text-gray-400">Noida, India</span>
            </div>
          </div>

          {/* Contact Form */}
          <form className="grid gap-6">
            <div>
              <label className="block text-gray-300 mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-gray-300 mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>
            </div>
            <Button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-black"
            >
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactUs;
