'use client';

import React from 'react';
import { Phone, MapPin, Facebook, Instagram, Mail } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="bg-primary-700 text-white py-2 text-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Contact Info */}
          <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
            <a href="tel:0720123123" className="flex items-center gap-1 hover:text-primary-200 transition-colors">
              <Phone size={14} />
              <span>0720.123.123</span>
            </a>
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>Strada Maria Rosetti 26A, București 020487</span>
            </div>
          </div>
          
          {/* Social Media */}
          <div className="flex items-center gap-4">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary-200 transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary-200 transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a 
              href="mailto:clinic@example.com" 
              className="hover:text-primary-200 transition-colors"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

