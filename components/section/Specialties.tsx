'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const specialties = [
  {
    title: 'Self-Esteem',
    description: 'Building a strong sense of self-worth is key to living a fulfilled life. Let\'s work together to bolster your self-esteem.',
    image: '/images/speciality_1.webp',
  },
  {
    title: 'Relationships',
    description: 'Navigating relationships can be complex. I\'m here to guide you through these complexities to help you form healthier connections.',
    image: '/images/speciality_2.webp',
  },
  {
    title: 'Burnout',
    description: 'Feeling overwhelmed by your career is more common than you think. Together, we\'ll identify strategies to manage and prevent burnout.',
    image: '/images/speciality_3.webp',
  },
];

export default function Specialties() {
  return (
    <section className="w-full xl:py-20 lg:py-16 py-12 xl:px-8 lg:px-6 md:px-4 px-2 bg-[#fbf6f1] font-gopher">
      <div className="max-w-[95%] mx-auto">
        {/* Header */}
        <motion.h2
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="xl:text-5xl lg:text-4xl text-3xl text-[#223614] text-center xl:mb-16 lg:mb-14 md:mb-12 mb-8 py-4"
        >
          My Specialties
        </motion.h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {specialties.map((specialty, index) => (
            <motion.div
              key={specialty.title}
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: index * 0.2 }}
              className="bg-[#e5e0da] border border-[#223614] overflow-hidden flex flex-col h-full"
            >
              {/* Text Section */}
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-xl text-[#223614] mb-8">
                  {specialty.title}
                </h3>
                <p className="text-sm text-[#223614] font-medium leading-relaxed flex-1">
                  {specialty.description}
                </p>
              </div>

              {/* Image Section */}
              <div className="p-6 md:p-4 lg:p-6 xl:p-8 flex justify-center items-center bg-[#e5e0da] mt-auto">
                <div className="w-56 h-56 md:w-36 md:h-36 lg:w-52 lg:h-52 xl:w-72 xl:h-72 rounded-full overflow-hidden">
                  <Image
                    src={specialty.image}
                    alt={specialty.title}
                    width={288}
                    height={288}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
