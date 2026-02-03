'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const faqData = [
  {
    question: 'Do you take insurance?',
    answer: 'Answer goes here.',
  },
  {
    question: 'What are your rates?',
    answer: 'Answer goes here.',
  },
  {
    question: 'Do you have any openings?',
    answer: 'Answer goes here.',
  },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#fbf6f1] py-16 md:py-32 px-8 md:px-16 xl:px-32 font-gopher">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center gap-12 md:gap-24 lg:gap-32">
        {/* Left Column - Arched Image */}
        <div className="w-full md:w-[45%] lg:w-[40%] flex justify-center md:justify-start items-start">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full aspect-[5/7] md:aspect-[2/3] xl:aspect-[2/3] max-w-[150px] md:max-w-[550px] rounded-t-full overflow-hidden border border-[#223614]/10"
          >
            <Image
              src="/images/faqs.webp"
              alt="Decorative flowers"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Right Column - FAQs */}
        <div className="w-full md:w-[55%] lg:w-[60%] flex flex-col justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-4xl lg:text-6xl text-[#223614] mb-8 md:mb-12 font-medium text-left"
          >
            FAQs
          </motion.h2>

          <div className="space-y-0 border-t border-b border-[#223614]">
            {faqData.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="border-b border-[#223614] last:border-0 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-4 md:py-4 lg:py-6 text-left flex items-center justify-between group transition-colors duration-300"
                >
                  <div className="flex items-center gap-4 md:gap-6">
                    {/* Plus/Minus Icon */}
                    <div className="relative w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
                      <div className="absolute w-5 md:w-6 h-[1.5px] bg-[#223614]" />
                      <motion.div
                        initial={false}
                        animate={{ rotate: openIndex === index ? 90 : 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="absolute w-[1.5px] h-5 md:h-6 bg-[#223614]"
                      />
                    </div>
                    <span className="text-3xl md:text-3xl lg:text-4xl text-[#223614]/90 font-medium group-hover:text-[#223614] transition-colors">
                      {faq.question}
                    </span>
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
                      <div className="pb-8 pl-10 md:pl-12 text-base md:text-lg text-[#223614]/80 max-w-lg">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
