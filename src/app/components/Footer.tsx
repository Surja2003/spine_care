import React from 'react';
import { Activity, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#0B6E6E] rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-xl">HZ Spin Care -</span>
                <span className="text-sm text-gray-400">Physiotherapy</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Heal Better. Move Freely. Live Pain-Free.<br/>
              Trusted by 1000+ patients in Patliputra, Patna for expert spinal care and physiotherapy.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-[#0B6E6E] rounded-full flex items-center justify-center hover:bg-[#74A98A] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#0B6E6E] rounded-full flex items-center justify-center hover:bg-[#74A98A] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-[#0B6E6E] rounded-full flex items-center justify-center hover:bg-[#74A98A] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-[#74A98A] transition-colors">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#74A98A] transition-colors">Services</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-[#74A98A] transition-colors">About Us</a></li>
              <li><a href="#testimonials" className="text-gray-400 hover:text-[#74A98A] transition-colors">Testimonials</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-[#74A98A] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-5 h-5 text-[#74A98A] flex-shrink-0 mt-1" />
                <span>Patliputra, Patna, Bihar</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-5 h-5 text-[#74A98A]" />
                <a href="tel:+919876543210" className="hover:text-[#74A98A] transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-5 h-5 text-[#74A98A]" />
                <a href="mailto:info@spinecarephysio.com" className="hover:text-[#74A98A] transition-colors">info@spinecarephysio.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2026 HZ Spin Care - Physiotherapy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
