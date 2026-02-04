'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const [lastScrollY, setLastScrollY] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    // Acquire background color as per scroll
    if (latest > 20) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }

    // Scroll hide/show logic with 20px threshold
    const diff = latest - lastScrollY;
    
    if (latest <= 0) {
      setIsVisible(true);
    } else if (diff > 20) {
      // Scrolled down 20px
      setIsVisible(false);
      setLastScrollY(latest);
    } else if (diff < -20) {
      // Scrolled up 20px
      setIsVisible(true);
      setLastScrollY(latest);
    }
  });

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const menuLinks = [
    { title: 'Blog', href: '/blog' },
    { title: 'Contact', href: '/contact' }
  ];

  return (
    <>
      <motion.header 
        initial={{ y: 0 }}
        animate={{ 
          y: isVisible || isOpen ? 0 : -120,
          backgroundColor: isScrolled || isOpen ? '#fbf6f1' : 'rgba(251, 246, 241, 0)',
          boxShadow: isScrolled || isOpen ? '0 1px 2px 0 rgba(0, 0, 0, 0.05)' : 'none',
          paddingTop: isScrolled || isOpen ? '12px' : '24px',
          paddingBottom: isScrolled || isOpen ? '12px' : '24px'
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-full px-6 md:px-12 flex justify-between items-center font-gopher z-[110]"
      >
        {/* Hamburger Menu Icon */}
        <div 
          className="lg:hidden flex flex-col gap-2 p-2 cursor-pointer w-10 h-10 justify-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          <motion.span 
            className="w-8 h-[1px] bg-[#223614]"
            animate={{ 
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 4.5 : 0
            }}
            transition={{ duration: 0.3 }}
          ></motion.span>
          <motion.span 
            className="w-8 h-[1px] bg-[#223614]"
            animate={{ 
              rotate: isOpen ? -45 : 0,
              y: isOpen ? -4.5 : 0
            }}
            transition={{ duration: 0.3 }}
          ></motion.span>
        </div>

        {/* Logo/Title */}
        <Link href="/" onClick={() => setIsOpen(false)} className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-medium text-[#223614]">
          Lilac Template
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-8">
          <Link href="/blog" className="font-medium text-lg text-[#1a4d2e] hover:opacity-80 transition-opacity">
            Blog
          </Link>
          <Link href="/contact" className="font-medium text-lg text-[#1a4d2e] hover:opacity-80 transition-opacity">
            Contact
          </Link>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[105] bg-[#fbf6f1] flex flex-col items-center justify-center font-gopher"
          >
            <div className="flex flex-col items-center gap-10 md:gap-14 text-center">
              {menuLinks.map((link, index) => (
                <div key={index} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.1 + (index * 0.1),
                      ease: [0.16, 1, 0.3, 1] // Custom ease out expo for premium feel
                    }}
                  >
                    <Link 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="text-4xl md:text-5xl text-[#223614] font-medium hover:opacity-70 transition-opacity block"
                    >
                      {link.title}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
