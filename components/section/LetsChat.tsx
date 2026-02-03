'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function LetsChat() {
  return (
    <section className="min-h-screen md:min-h-[85vh] lg:min-h-screen w-full xl:h-[80vh] bg-[#e5e0da] overflow-hidden flex flex-col-reverse md:flex-row font-gopher py-12 md:py-0 lg:py-8">
      {/* Left Column - Text Content */}
      <div className="w-full md:w-[55%] xl:w-[55%] flex flex-col justify-center px-8 md:pl-16 md:pr-8 xl:pl-32 xl:pr-24">
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-4xl md:text-4xl lg:text-5xl xl:text-6xl text-[#223614] mb-8 leading-tight font-medium"
        >
          Hi, I&apos;m Lilac.
        </motion.h2>
        
        <motion.p
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="text-lg xl:text-lg text-[#223614] mb-16 md:mb-8 lg:mb-24 leading-relaxed font-medium mx-auto md:mx-0"
        >
          I&apos;m committed to providing a safe and supportive environment 
          where we can explore your thoughts, feelings, and behaviors. With 
          empathy and guidance, we&apos;ll work together to navigate the 
          challenges life throws your way.
        </motion.p>
        
        <motion.div
           initial={{ y: 50, opacity: 0 }}
           whileInView={{ y: 0, opacity: 1 }}
           viewport={{ once: true, amount: 0.3 }}
           transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
           className="flex justify-center items-center mb-6"
        >
          <a 
            href="#contact" 
            className="group inline-flex items-center gap-4 lg:px-10 px-6 py-2 lg:py-3 border border-[#223614] text-[#223614] text-xs lg:text-sm uppercase tracking-widest font-medium hover:bg-[#223614] hover:text-white transition-all duration-[800ms] ease-in-out"
          >
            LET&apos;S CHAT
            <span className="text-lg transition-transform duration-[800ms]">→</span>
          </a>
        </motion.div>
      </div>

      {/* Right Column - Images with Arched Frame */}
      <div className="w-full md:w-[45%] xl:w-[40%] flex items-center justify-center relative mb-16 md:mb-0 lg:pr-44 md:pr-12 px-12 md:px-0">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative w-[180px] md:w-[300px] lg::w-[420px] md:max-w-none aspect-[4/6] md:aspect-[3/4] max-h-[600px] h-[80%] md:h-[75%] lg:h-[70%] xl:h-[80%] md:max-h-[700px]"
        >
          {/* Main Arched Image */}
          <div className="absolute inset-0 rounded-t-full overflow-hidden border border-[#223614]/10">
            <Image
              src="/images/lets_chat.webp"
              alt="Lilac holding flowers"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Overlapping Circular Image */}
          <motion.div 
            initial={{ scale: 0, opacity: 0, x: 50, y: 50 }}
            whileInView={{ scale: 1, opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="absolute bottom-0 -right-12 md:-bottom-10 md:-right-10 lg:-bottom-12 lg:-right-32 w-32 h-32 md:w-44 md:h-44 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden shadow-sm"
          >
            <Image
              src="/images/lets_chat_circle.webp"
              alt="Close up of lilac flowers"
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
