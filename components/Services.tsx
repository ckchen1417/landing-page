'use client';

import React from 'react';
import { Heart, Syringe, Scissors, Stethoscope, AlertCircle, Sparkles, Microscope, Cpu } from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Consultations',
    description: 'Complete examinations and professional diagnostics for your pet.',
    price: '$50 - $80'
  },
  {
    icon: Syringe,
    title: 'Vaccinations',
    description: 'Complete vaccination programs for all ages.',
    price: '$30 - $65'
  },
  {
    icon: Heart,
    title: 'Surgery',
    description: 'Surgical procedures in modern and safe conditions.',
    price: 'from $150'
  },
  {
    icon: Scissors,
    title: 'Dental Care',
    description: 'Professional dental cleaning and dental treatments.',
    price: '$95 - $190'
  },
  {
    icon: AlertCircle,
    title: 'Emergency Care',
    description: 'Emergency services available 24/7 for critical situations.',
    price: 'from $95'
  },
  {
    icon: Sparkles,
    title: 'Grooming',
    description: 'Professional grooming and care services for your pet.',
    price: '$35 - $95'
  },
  {
    icon: Microscope,
    title: 'Laboratory Tests',
    description: 'Complete laboratory tests for accurate diagnostics.',
    price: '$20 - $130'
  },
  {
    icon: Cpu,
    title: 'Microchipping',
    description: 'Permanent electronic identification for your pet\'s safety.',
    price: '$50'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a complete range of veterinary services for optimal care of your pet
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-primary-50 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-primary-100"
            >
              <div className="bg-primary-600 text-white w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="pt-4 border-t border-primary-200">
                <span className="text-primary-700 font-bold text-lg">{service.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Prices Section */}
        <div id="prices" className="bg-primary-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Special Packages
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Basic Package */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Basic Package</h4>
                <div className="text-4xl font-bold text-primary-600 mb-2">$145</div>
                <p className="text-gray-600">Essential care</p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">General consultation</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">Complete vaccination</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">Deworming</span>
                </li>
              </ul>
              <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Choose Package
              </button>
            </div>

            {/* Premium Package */}
            <div className="bg-primary-600 text-white rounded-xl p-8 shadow-xl transform scale-105">
              <div className="text-center mb-6">
                <div className="inline-block bg-white text-primary-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                  MOST POPULAR
                </div>
                <h4 className="text-2xl font-bold mb-2">Premium Package</h4>
                <div className="text-4xl font-bold mb-2">$275</div>
                <p className="text-primary-100">Complete care</p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <span>Everything in Basic Package</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <span>Laboratory tests</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <span>Dental cleaning</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                  <span>Microchipping</span>
                </li>
              </ul>
              <button className="w-full bg-white text-primary-600 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
                Choose Package
              </button>
            </div>

            {/* VIP Package */}
            <div className="bg-white rounded-xl p-8 shadow-md">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">VIP Package</h4>
                <div className="text-4xl font-bold text-primary-600 mb-2">$485</div>
                <p className="text-gray-600">Premium care</p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">Everything in Premium Package</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">Unlimited consultations (1 year)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">Monthly grooming</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary-600" />
                  </div>
                  <span className="text-gray-700">20% discount on all services</span>
                </li>
              </ul>
              <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Choose Package
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

