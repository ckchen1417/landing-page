'use client';

import React from 'react';
import { Phone } from 'lucide-react';

export default function StickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-primary-700 text-white py-4 shadow-lg z-40">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <span className="text-sm sm:text-base font-medium text-center">
            Call to make an appointment
          </span>
          <a
            href="tel:0720123123"
            className="flex items-center gap-2 bg-white text-primary-700 px-6 py-3 rounded-full hover:bg-primary-50 transition-colors font-bold text-lg shadow-md"
          >
            <Phone size={20} />
            <span>0720.123.123</span>
          </a>
        </div>
      </div>
    </div>
  );
}

