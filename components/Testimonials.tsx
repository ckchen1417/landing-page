'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Maria Johnson',
    pet: 'Max (Golden Retriever)',
    image: '/testimonials/person1.jpg',
    rating: 5,
    text: 'The team at Family Vet Clinic is extraordinary! They took care of Max as if he were their own. Professionalism and empathy at the highest level.'
  },
  {
    name: 'Alex Peterson',
    pet: 'Luna (Persian Cat)',
    image: '/testimonials/person2.jpg',
    rating: 5,
    text: 'We had an emergency with Luna and they were available immediately. The doctor was very attentive and kept me updated constantly. Thank you!'
  },
  {
    name: 'Elena Smith',
    pet: 'Rocky (Labrador)',
    image: '/testimonials/person3.jpg',
    rating: 5,
    text: 'The best veterinary clinic in town! Fair prices, excellent services, and a team that truly loves animals.'
  },
  {
    name: 'Michael Brown',
    pet: 'Bella (Beagle)',
    image: '/testimonials/person4.jpg',
    rating: 5,
    text: 'Appointments are very easy to make, and the clinic is always clean and well organized. Bella feels safe here.'
  },
  {
    name: 'Anna Williams',
    pet: 'Whiskers (Cat)',
    image: '/testimonials/person5.jpg',
    rating: 5,
    text: 'Our doctor is amazing! They explain everything clearly and answer all questions. We feel very lucky to be here.'
  },
  {
    name: 'Chris Davis',
    pet: 'Zeus (German Shepherd)',
    image: '/testimonials/person6.jpg',
    rating: 5,
    text: 'Since discovering Family Vet Clinic, I won\'t consider going anywhere else. Professional, fast, and friendly team!'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-primary-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're proud of the trust our clients and their pets place in us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primary-200">
                <Quote size={40} />
              </div>

              {/* Profile */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-primary-100">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=2563eb&color=fff&size=128`;
                    }}
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.pet}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-primary-600 text-white rounded-2xl p-12 inline-block">
            <h3 className="text-3xl font-bold mb-4">Want to Be Our Next Happy Client?</h3>
            <p className="text-primary-100 mb-6 text-lg">
              Book today and give your pet the best care possible
            </p>
            <a
              href="tel:0720123123"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-50 transition-colors shadow-lg"
            >
              Call Now: 0720.123.123
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

