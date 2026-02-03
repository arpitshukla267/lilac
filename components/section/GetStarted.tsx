'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function GetStarted() {
  return (
    <section className="w-full bg-[#7e7b46] py-24 md:py-24 lg:py-40 px-8 md:px-16 xl:px-32 font-gopher text-[#fbf6f1]">
      <div className="max-w-[1000px] mx-auto flex flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-3xl lg:text-4xl xl:text-5xl mb-10 lg:mb-12 font-medium"
        >
          Get started today.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl lg:text-xl mb-12 md:mb-16 md:max-w-sm lg:max-w-2xl leading-relaxed font-normal"
        >
          Ready to take the first step towards a happier, healthier you? <br/>
          Contact me to book your first session. I look forward to 
          starting this therapeutic journey with you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-4 px-4 lg:px-6 py-3 md:px-12 md:py-3 border border-[#fbf6f1] text-[#fbf6f1] text-sm md:text-sm uppercase tracking-widest font-medium hover:bg-[#fbf6f1] hover:text-[#7e7b46] transition-all duration-500 ease-in-out group"
          >
            GET IN TOUCH<span className="text-xl transition-transform duration-500 group-hover:translate-x-2">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
