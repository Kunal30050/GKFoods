import React from 'react';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram, FiTwitter } = FiIcons;

const Footer = () => {
  return (
    <footer className="bg-amber-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl font-serif">श्री</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif">Shree Gurukrupa Foods</h3>
                <p className="text-amber-200 text-sm">Authentic Traditional Taste</p>
              </div>
            </div>
            <p className="text-amber-100 mb-4 max-w-md">
              Bringing you the authentic taste of traditional Indian snacks and upwas foods, 
              made with love and the finest ingredients, delivered fresh to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-amber-200 hover:text-white transition-colors">
                <SafeIcon icon={FiFacebook} size={20} />
              </a>
              <a href="#" className="text-amber-200 hover:text-white transition-colors">
                <SafeIcon icon={FiInstagram} size={20} />
              </a>
              <a href="#" className="text-amber-200 hover:text-white transition-colors">
                <SafeIcon icon={FiTwitter} size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Menu</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Order Online</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <SafeIcon icon={FiPhone} className="text-amber-200" />
                <span className="text-amber-100">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <SafeIcon icon={FiMail} className="text-amber-200" />
                <span className="text-amber-100">info@shreegurupafood.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <SafeIcon icon={FiMapPin} className="text-amber-200 mt-1" />
                <span className="text-amber-100">
                  123 Traditional Street,<br />
                  Mumbai, Maharashtra 400001
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-8 pt-8 text-center">
          <p className="text-amber-200">
            © 2024 Shree Gurukrupa Foods. All rights reserved. | Made with ❤️ for authentic taste lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;