'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function WorkWithMe() {
  return (
    <section className="min-h-screen w-full xl:h-[80vh] bg-[#c2bfcb] overflow-hidden flex">
      {/* Left Column - Image (Reversed from GetInTouch) */}
      <div className="w-[50%] flex items-center justify-center relative">
         {/* Added relative to parent to contain absolute image if needed, or just match GetInTouch structure */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="w-full h-full relative"
        >
          <Image
            src="/images/work_with_me.webp"
            alt="Woman looking up with hope"
            width={700} 
            height={800}
            className="w-full h-full object-cover" 
            priority
          />
        </motion.div>
      </div>

      {/* Right Column - Text Content (Reversed from GetInTouch) */}
      <div className="relative w-[60%] bg-[#c2bfcb] flex flex-col justify-center">
        <div className="font-gopher xl:px-16 lg:px-12 md:px-8 px-4 xl:py-20">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="xl:text-5xl lg:text-4xl md:text-3xl text-[#223614] mb-8 leading-tight"
          >
            You don’t have to do this all <span className="italic">alone</span>.
          </motion.h2>
          
          <motion.p
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="text-lg text-[#223614] mb-6 leading-relaxed font-medium"
          >
            If you are facing any of these, there’s hope:
          </motion.p>
          
          <motion.ul
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="text-lg text-[#223614] mb-10 leading-relaxed font-medium list-disc pl-5 space-y-2"
          >
            <li>Persistent feelings of sadness or hopelessness</li>
            <li>Trouble focusing or making decisions</li>
            <li>Difficulty maintaining relationships</li>
            <li>Feeling constantly exhausted or unmotivated</li>
            <li>A pervasive sense of being overwhelmed</li>
          </motion.ul>

          <motion.p
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
            className="text-lg text-[#223614] mb-10 leading-relaxed font-medium"
          >
            With empathy and guidance, we&apos;ll work together to navigate the challenges life throws your way.
          </motion.p>
        </div>
        
        <div className="group absolute bottom-0 py-5 w-full text-center border-t border-[#223614] hover:bg-[#223614] hover:cursor-pointer duration-[800ms] transition-colors">
          <a 
            href="#contact" 
            className="text-md text-[#223614] font-medium group-hover:text-white transition-colors duration-[800ms] inline-flex items-center gap-2"
          >
            WORK WITH ME
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
