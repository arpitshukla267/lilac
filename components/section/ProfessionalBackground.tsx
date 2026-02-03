'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const backgroundData = [
  {
    title: 'Education',
    content: 'Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.',
  },
  {
    title: 'Licensure',
    content: 'Details about licensure will go here. Content can be customized as needed.',
  },
  {
    title: 'Certifications',
    content: 'Details about certifications will go here. Content can be customized as needed.',
  },
];

export default function ProfessionalBackground() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default open first one as in the image

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#e5e0da] py-20 md:py-24 lg:py-28 px-8 md:px-16 xl:px-32 font-gopher">
      <div className="max-w-sm lg:max-w-[900px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-wrap text-3xl md:text-3xl lg:text-[42px] xl:text-[48px] text-[#223614] mb-12 md:mb-4 lg:mb-14 text-center font-medium leading-[1.1]"
        >
          My Professional Background
        </motion.h2>

        <div className="max-w-md lg:max-w-2xl mx-auto border-t border-[#223614]">
          {backgroundData.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 * index }}
              className="border-b border-[#223614] overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full py-3 md:py-4 lg:py-4 text-left flex items-center justify-between group"
              >
                <span className="text-xl md:text-xl lg:text-2xl text-[#223614]/90 font-medium group-hover:text-[#223614] transition-colors tracking-wide">
                  {item.title}
                </span>
                
                {/* Plus/Minus Icon */}
                <div className="relative w-6 h-6 flex items-center justify-center">
                  <div className="absolute w-5 md:w-5 lg:w-5 h-[1.5px] bg-[#223614]" />
                  <motion.div
                    initial={false}
                    animate={{ rotate: openIndex === index ? 90 : 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute w-[1.5px] h-5 md:h-5 lg:h-5 bg-[#223614]"
                  />
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  >
                    <div className="pb-10 md:pb-12 pl-8 md:pl-16 text-lg md:text-xl text-[#223614]/80 max-w-2xl leading-relaxed">
                      {item.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
