'use client';

import React from 'react';
import { Phone, MapPin, Mail, Facebook, Instagram, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white pt-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Family Vet Clinic</h3>
            <p className="text-primary-200 mb-4">
              We provide professional and compassionate veterinary care for your beloved pets. Our dedicated team is always ready to help.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-primary-200">
              <a href="tel:0720123123" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone size={18} />
                <span>0720.123.123</span>
              </a>
              <a href="mailto:clinic@example.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={18} />
                <span>clinic@example.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Strada Maria Rosetti 26A<br />București 020487</span>
              </div>
            </div>
          </div>

          {/* Program */}
          <div>
            <h4 className="text-xl font-semibold mb-4">Hours</h4>
            <div className="space-y-2 text-primary-200">
              <div className="flex items-start gap-2">
                <Clock size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <p>Monday - Friday: 09:00 - 19:00</p>
                  <p>Saturday: 09:00 - 14:00</p>
                  <p>Sunday: Closed</p>
                  <p className="mt-2 text-white font-semibold">Emergency: 24/7</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 mt-6">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary-300 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-8 pt-8 text-center text-primary-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Family Vet Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

