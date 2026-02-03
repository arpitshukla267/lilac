'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function GetInTouch() {
  return (
    <section className=" w-full xl:h-[80vh] bg-[#e5e0da] overflow-hidden flex ">
      {/* Left Column - Text Content */}
      <div className="relative w-[60%] bg-[#e5e0da] flex flex-col justify-center">
        <div className="font-gopher xl:px-16 lg:px-12 md:px-8 px-4 xl:py-20">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="xl:text-5xl lg:text-4xl md:text-3xl text-[#223614] mb-8 leading-tight"
          >
            Live a fulfilling life.
          </motion.h2>
          <motion.p
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="text-lg text-[#223614] mb-6 leading-relaxed font-medium"
          >
            Life can be challenging—especially when you&apos;re trying to balance your personal and professional life.
          </motion.p>
          <motion.p
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="text-lg text-[#223614] mb-10 leading-relaxed font-medium"
          >
            It&apos;s easy to feel like you&apos;re alone in facing these challenges, but I want you to know that I&apos;m here to help.
          </motion.p>
        </div>
        <div className="group absolute bottom-0 py-5 w-full text-center border-t border-[#223614] hover:bg-[#223614] hover:cursor-pointer duration-[800ms] transition-colors">
          <a 
            href="#contact" 
            className="text-md text-[#223614] font-medium group-hover:text-white transition-colors duration-[800ms] inline-flex items-center gap-2"
          >
            GET IN TOUCH
            <span>→</span>
          </a>
        </div>
      </div>

      {/* Right Column - Image */}
      <div className="w-[50%] flex items-center justify-center">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="w-full h-full relative"
        >
          <Image
            src="/images/getintouch.webp"
            alt="Flat lay arrangement of lifestyle items"
            width={512}
            height={584}
            className=" w-full object-contain"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}

