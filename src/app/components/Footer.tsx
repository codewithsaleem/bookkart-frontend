import Link from "next/link";
import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
  FaLink,
} from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
          {/* ABOUT US */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">ABOUT US</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about-us"
                  className="text-gray-400 hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-gray-400 hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* USEFUL LINKS */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">USEFUL LINKS</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-400 hover:text-white"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-gray-400 hover:text-white">
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* POLICIES */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">POLICIES</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-400 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-use"
                  className="text-gray-400 hover:text-white"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* FOLLOW US & CONTACT */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">CONNECT WITH US</h3>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white">
                <FaLinkedin />{" "}
                <Link
                  href="https://www.linkedin.com/in/mohd-saleem"
                  target="_blank"
                >
                  LinkedIn
                </Link>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white">
                <FaLink />{" "}
                <Link
                  href="https://saleemportfolio.onrender.com/"
                  target="_blank"
                >
                  Portfolio
                </Link>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white">
                <FaInstagram />{" "}
                <Link
                  href="https://www.instagram.com/mohd.saleem"
                  target="_blank"
                >
                  Instagram
                </Link>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white">
                <FaWhatsapp />{" "}
                <Link href="https://wa.me/919838302220" target="_blank">
                  +91 9838302220
                </Link>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white">
                <MdEmail />{" "}
                <Link href="mailto:saleem30051999@gmail.com">
                  saleem30051999@gmail.com
                </Link>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 text-gray-400 hover:text-white">
                <MdPhone /> <Link href="tel:+919838302220">+91 9838302220</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} BookKart. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
