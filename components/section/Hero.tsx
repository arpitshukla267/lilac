'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="w-full min-h-screen flex flex-col md:flex-row">
      {/* Left Column - Image */}
      <div className="xl:w-[40%] md:w-[50%] w-full relative overflow-hidden px-8 md:px-6 lg:pl-16 pt-32 md:pt-36 lg:pt-36 flex flex-col justify-center">
        <motion.div
          initial={{ y: '40%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full flex justify-center md:block"
        >
          <div className="w-[180px] h-[280px] md:w-full md:h-[450px] lg:h-[550px] xl:h-full rounded-t-full overflow-hidden mx-auto">
            <Image
              src="/images/hero.webp"
              alt="Person holding lilacs"
              width={200}
              height={700}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>

      {/* Right Column - Text and CTA */}
      <div className="xl:w-[60%] md:w-[55%] w-full flex flex-col justify-center items-center px-6 md:px-12 lg:px-24 xl:px-32 text-center py-4 md:py-12 md:pb-8 md:mt-12 lg:-mt-24 font-gopher">
        <motion.h1
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-lg text-5xl md:text-5xl lg:text-6xl xl:text-[77px] text-[#223614] mb-6 leading-tight"
        >
          Live your life in full bloom
        </motion.h1>
        <motion.p
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="text-lg md:text-xl text-[#223614] mb-8 font-medium md:text-nowrap"
        >
          Therapy for Adults in Minneapolis, MN
        </motion.p>
        <motion.button
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
          className=" px-7 py-3 border-1 md:border-2 border-[#223614] text-[#223614] hover:bg-[#223614] hover:cursor-pointer duration-[800ms] hover:text-white transition-colors flex items-center gap-2 font-medium"
        >
          CONNECT WITH ME
          <span>→</span>
        </motion.button>
      </div>
    </section>
  );
}
