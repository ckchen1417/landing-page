'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, Navigation } from 'lucide-react';

export default function MapSection() {
  const address = "Strada Maria Rosetti 26A, București 020487";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section id="map" className="py-20 bg-white">
      <div id="contact" className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visit Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find us in the heart of Bucharest. Come meet us and see our modern facilities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-primary-50 to-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-primary-600 text-white p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-600">
                      Strada Maria Rosetti 26A<br />
                      București 020487
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mt-2"
                    >
                      <Navigation size={16} />
                      <span>Get directions</span>
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-primary-600 text-white p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <a 
                      href="tel:0720123123"
                      className="text-gray-600 hover:text-primary-600 transition-colors"
                    >
                      0720.123.123
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      Mon - Fri: 09:00 - 19:00
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-primary-600 text-white p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <a 
                      href="mailto:clinic@example.com"
                      className="text-gray-600 hover:text-primary-600 transition-colors"
                    >
                      clinic@example.com
                    </a>
                    <p className="text-sm text-gray-500 mt-1">
                      We respond within 24h
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-primary-600 text-white p-3 rounded-lg">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Hours</h4>
                    <div className="text-gray-600 space-y-1">
                      <p>Monday - Friday: 09:00 - 19:00</p>
                      <p>Saturday: 09:00 - 14:00</p>
                      <p>Sunday: Closed</p>
                      <p className="text-primary-600 font-semibold mt-2">
                        Emergency: 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-primary-600 text-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">How to Reach Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary-200 mt-1">•</span>
                  <span>By metro: Piața Romană Station (5 min walk)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-200 mt-1">•</span>
                  <span>By bus: Lines 133, 331, 335</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-200 mt-1">•</span>
                  <span>Parking available in front of the clinic</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-200 mt-1">•</span>
                  <span>Easy access for people with disabilities</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="h-[600px] rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2847.8!2d26.0938!3d44.4483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDI2JzUzLjkiTiAyNsKwMDUnMzcuNyJF!5e0!3m2!1sen!2sro!4v1234567890`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Family Vet Clinic Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

