"use client"
import React from 'react';
import { IconType } from 'react-icons'; import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub
} from 'react-icons/fa';
import {
  MdEmail,
  MdPhone,
  MdLocationOn,
  MdSend
} from 'react-icons/md';
import { HiChevronRight } from 'react-icons/hi';
import Image from 'next/image';
import logo from "/public/logo.png";

interface SocialLink {
  icon: IconType;
  label: string;
  bg: string;
}

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  // Type-safe arrays for navigation items
  const companyLinks: string[] = ['About Us', 'Careers', 'Press', 'Blog', 'Partners'];
  const supportLinks: string[] = ['Help Center', 'Contact Us', 'FAQ', 'Documentation', 'Community'];

  const socialLinks: SocialLink[] = [
    { icon: FaFacebookF, label: 'Facebook', bg: 'bg-blue-600' },
    { icon: FaInstagram, label: 'Instagram', bg: 'bg-pink-600' },
    { icon: FaLinkedinIn, label: 'LinkedIn', bg: 'bg-blue-700' },
    { icon: FaGithub, label: 'GitHub', bg: 'bg-gray-800' }
  ];

  return (
    <footer className="bg-white text-gray-800 border-t border-gray-200">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">

          {/* Brand & Description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <Image src={logo} alt="logo" width={110} height={36} />
              <div>
                <h2 className="text-3xl font-bold">
                  <span className="text-orange-500">Expandot</span>
                  <span className="text-gray-800">Technologies</span>
                </h2>
                <p className="text-sm text-gray-500">Digital Solutions</p>
              </div>
            </div>
            <p className="text-gray-600 max-w-md">
              We create exceptional digital experiences that drive growth and innovation.
              Our team is dedicated to delivering cutting-edge solutions.
            </p>


          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800 pb-3 border-b border-orange-500">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-orange-500 transition-colors duration-300 flex items-center group"
                    aria-label={`Navigate to ${item}`}
                  >
                    <HiChevronRight
                      className="h-4 w-4 text-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800 pb-3 border-b border-orange-500">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-orange-500 transition-colors duration-300 flex items-center group"
                    aria-label={`Navigate to ${item}`}
                  >
                    <HiChevronRight
                      className="h-4 w-4 text-orange-500 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-hidden="true"
                    />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gray-800 pb-3 border-b border-orange-500">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MdLocationOn
                  className="h-5 w-5 text-orange-500 mr-3 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-gray-600">Karachi, Pakistan</span>
              </li>
              <li className="flex items-center">
                <MdPhone
                  className="h-5 w-5 text-orange-500 mr-3 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-gray-600">+92 313 1191977</span>
              </li>
              <li className="flex items-center">
                <MdEmail
                  className="h-5 w-5 text-orange-500 mr-3 flex-shrink-0"
                  aria-hidden="true"
                />
                <a href='mailto:expandotofficial@gmail.com' className="text-gray-600">expandotofficial<br/>@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Newsletter & Social */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Stay Updated</h3>
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter for the latest updates and offers.
            </p>
            <form
              className="flex flex-col sm:flex-row gap-3"
              onSubmit={(e: React.FormEvent) => {
                e.preventDefault();
                // Handle form submission
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                required
                aria-label="Email address for newsletter subscription"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center"
                aria-label="Subscribe to newsletter"
              >
                <span>Subscribe</span>
                <MdSend className="ml-2 h-5 w-5" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Follow Us</h3>
            <p className="text-gray-600 mb-6">Connect with us on social media</p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className={`${social.bg} text-white p-3 rounded-lg hover:opacity-90 transition-opacity duration-300 flex items-center`}
                  aria-label={`Follow us on ${social.label}`}
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                  <span className="ml-2 hidden sm:inline">{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Expandot Technologies. All rights reserved</p>
          <div className="mt-2">
            <a
              href="#"
              className="hover:text-orange-500 transition-colors duration-300 mx-2"
              aria-label="Privacy Policy"
            >
              Privacy Policy
            </a>
            <span className="text-gray-300" aria-hidden="true">|</span>
            <a
              href="#"
              className="hover:text-orange-500 transition-colors duration-300 mx-2"
              aria-label="Terms of Service"
            >
              Terms of Service
            </a>
            <span className="text-gray-300" aria-hidden="true">|</span>
            <a
              href="#"
              className="hover:text-orange-500 transition-colors duration-300 mx-2"
              aria-label="Cookie Policy"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;