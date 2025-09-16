import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa6';

const Footer = () => {
  return (
        <footer className="bg-gray-800 text-white p-6 mt-8">
       <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <div>
          <p>&copy; 2025 Social Networking Site. All rights reserved.</p>
          <div className="flex space-x-4 mt-2 justify-center sm:justify-start">
            
            <Link to="/about" className="hover:underline">About Us</Link>
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="hover:underline">Terms of Service</Link>
            <Link to="/contact" className="hover:underline">Contact Us</Link>
          </div>
           </div>
         <div className="flex space-x-4 mt-4 sm:mt-0">
           
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook size={24} /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter size={24} /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram size={24} /></a>
        </div>
       </div>
        </footer>
  );
};

export default Footer;