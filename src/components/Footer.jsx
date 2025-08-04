import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#212529] text-gray-400 text-sm pt-12 ">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pb-10 ">
        {/* Logo & Contact */}
        <div>
              <img
              src="data:image/png;base64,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"
              alt="logo"
              className="w-22 h-8"
            />
          {/* <h2 className="text-white text-xl font-bold mb-4">🛍️ KUMO</h2> */}
          <p>3298 Grant Street Longview, TX<br />United Kingdom 75601</p>
          <p className="mt-3">1-202-555-0106<br />help@shopper.com</p>
          <div className="flex space-x-4 mt-4 text-white">
            <FaFacebookF />
            <FaTwitter />
            <FaYoutube />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>

        {/* Supports */}
        <div>
          <h3 className="text-white font-semibold mb-4">SUPPORTS</h3>
          <ul className="space-y-2">
            <li>Contact Us</li>
            <li>About Page</li>
            <li>Size Guide</li>
            <li>Shipping & Returns</li>
            <li>FAQ's Page</li>
            <li>Privacy</li>
          </ul>
        </div>

        {/* Shop */}
        <div>
          <h3 className="text-white font-semibold mb-4">SHOP</h3>
          <ul className="space-y-2">
            <li>Men's Shopping</li>
            <li>Women's Shopping</li>
            <li>Kids's Shopping</li>
            <li>Furniture</li>
            <li>Discounts</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4">COMPANY</h3>
          <ul className="space-y-2">
            <li>About</li>
            <li>Blog</li>
            <li>Affiliate</li>
            <li>Login</li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-white font-semibold mb-4">SUBSCRIBE</h3>
          <p>Receive updates, hot deals, discounts sent straight in your inbox daily</p>
          <div className="flex mt-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 bg-gray-800 text-white placeholder-gray-500"
            />
            <button className="bg-gray-700 px-4 text-white">→</button>
          </div>
          <p className="mt-4 text-white font-semibold">Secure Payments</p>
          <div className="flex space-x-2 mt-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" className="w-10" alt="Visa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" className="w-10" alt="MasterCard" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo_%282018%29.svg" className="w-10" alt="Amex" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Discover_Card_logo.svg" className="w-10" alt="Discover" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-500 text-xs px-4">
        © 2025 Kumo. Design & Develop By ❤️ Shreethemes.
      </div>
    </footer>
  );
}
