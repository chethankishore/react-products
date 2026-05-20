import React from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div>
          <h1 className="text-3xl font-black text-orange-500">
            ShopVerse
          </h1>

          <p className="text-gray-400 mt-5 leading-relaxed">
            Modern React product application with stunning UI, smooth
            experience and trending products powered by FakeStore API.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="bg-white/10 hover:bg-orange-500 transition-all duration-300 p-3 rounded-full text-lg hover:scale-110"
            >
              <FaGithub />
            </a>

            <a
              href="#"
              className="bg-white/10 hover:bg-orange-500 transition-all duration-300 p-3 rounded-full text-lg hover:scale-110"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="bg-white/10 hover:bg-orange-500 transition-all duration-300 p-3 rounded-full text-lg hover:scale-110"
            >
              <FaLinkedin />
            </a>

            <a
              href="#"
              className="bg-white/10 hover:bg-orange-500 transition-all duration-300 p-3 rounded-full text-lg hover:scale-110"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-2xl font-bold mb-5">Quick Links</h2>

          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Home
            </li>

            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Products
            </li>

            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Contact Us
            </li>

            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              About
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-2xl font-bold mb-5">Categories</h2>

          <ul className="space-y-4 text-gray-400">
            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Electronics
            </li>

            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Fashion
            </li>

            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Accessories
            </li>

            <li className="hover:text-orange-500 transition-all duration-300 cursor-pointer">
              Lifestyle
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-2xl font-bold mb-5">
            Stay Updated
          </h2>

          <p className="text-gray-400 mb-5">
            Subscribe for latest products and updates.
          </p>

          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white/10 border border-gray-700 focus:border-orange-500 outline-none px-4 py-3 rounded-xl"
            />

            <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 py-3 rounded-xl font-semibold hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 py-6 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <p className="text-gray-500 text-sm">
          © 2026 ShopVerse. All rights reserved.
        </p>

        <div className="flex gap-6 text-gray-500 text-sm">
          <p className="hover:text-orange-500 cursor-pointer transition-all duration-300">
            Privacy Policy
          </p>

          <p className="hover:text-orange-500 cursor-pointer transition-all duration-300">
            Terms & Conditions
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;