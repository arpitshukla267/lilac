'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function LetsChat_mobile() {
  return (
    <section className="w-full bg-[#e5e0da] py-24 px-8 font-gopher flex flex-col items-center overflow-hidden">
      {/* Title */}
      <motion.h2
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl text-[#223614] mb-10 text-center font-medium leading-tight"
      >
        Hi, I&apos;m Lilac.
      </motion.h2>

      {/* Main Image (Arched) */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative w-[85%] aspect-[4/5] rounded-t-full overflow-hidden mb-16 max-w-[320px]"
      >
        <Image
          src="/images/lets_chat.webp"
          alt="Lilac holding flowers"
          fill
          className="object-cover"
        />
        
        {/* Overlapping Circle (Smaller on mobile) */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full overflow-hidden border-[8px] border-[#e5e0da] shadow-sm"
        >
          <Image
            src="/images/lets_chat_circle.webp"
            alt="Lilac flowers close up"
            fill
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-center text-[#223614] text-lg mb-12 leading-relaxed max-w-md font-medium"
      >
        I&apos;m committed to providing a safe and supportive environment 
        where we can explore your thoughts, feelings, and behaviors. With 
        empathy and guidance, we&apos;ll work together to navigate the 
        challenges life throws your way.
      </motion.p>

      {/* Button */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <a 
          href="#contact" 
          className="inline-flex items-center gap-3 px-10 py-3 border border-[#223614] text-[#223614] text-sm uppercase tracking-widest font-medium hover:bg-[#223614] hover:text-white transition-all duration-[800ms] ease-in-out"
        >
          LET&apos;S CHAT
          <span className="text-lg">→</span>
        </a>
      </motion.div>
    </section>
  );
}
