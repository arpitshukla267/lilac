'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function WorkWithMe_mobile() {
  return (
    <section className="w-full bg-[#c2bfcb] overflow-hidden flex flex-col-reverse">
      {/* Text Content */}
      <div className="relative w-full bg-[#c2bfcb] flex flex-col justify-center">
        <div className="font-gopher px-8 py-12 pb-24">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl text-[#223614] mb-8 leading-tight"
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

      {/* Image */}
      <div className="w-full h-[300px] flex items-center justify-center">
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
    </section>
  );
}
