import React from "react";
import Logo from "./Logo";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-gray-100 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Logo />
            <p className="text-gray-500 font-medium leading-relaxed">
              DHR SuperMart is your ultimate destination for the freshest groceries, 
              handpicked fruits, and daily essentials. We bring the market to your doorstep with love and care.
            </p>
            <div className="flex items-center gap-4">
              {["instagram", "facebook", "twitter", "linkedin"].map((social) => (
                <a 
                  key={social}
                  href="#" 
                  className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-xl text-gray-400 hover:bg-primary hover:text-white transition-all shadow-sm"
                >
                  <i className={`fab fa-${social}`}></i>
                  {/* Fallback SVGs if FontAwesome is not loaded */}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={social === 'instagram' ? "M16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5z" : social === 'facebook' ? "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" : "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"} />
                    {social === 'instagram' && <circle cx="12" cy="12" r="4" />}
                    {social === 'instagram' && <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 lg:pl-10">
            <h4 className="text-lg font-black text-gray-900">Explore</h4>
            <ul className="space-y-4">
              {["Home", "All Products", "Categories", "Best Sellers"].map((item) => (
                <li key={item}>
                  <Link to={item === "Home" ? "/" : "/products"} className="text-gray-500 font-bold hover:text-primary transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-6 lg:pl-10">
            <h4 className="text-lg font-black text-gray-900">Support</h4>
            <ul className="space-y-4">
              {["Help Center", "Privacy Policy", "Terms of Service", "Contact Us"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 font-bold hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-6">
            <h4 className="text-lg font-black text-gray-900">Stay Fresh</h4>
            <p className="text-gray-500 font-medium">Subscribe to get special offers and seasonal deals.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Email address"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 focus:bg-white outline-none transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-primary text-white px-4 rounded-xl shadow-lg shadow-primary/20 hover:bg-indigo-700 transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-400 font-bold text-sm">
            © 2026 <span className="text-primary">DHR SuperMart</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg" alt="Visa" className="h-3 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
