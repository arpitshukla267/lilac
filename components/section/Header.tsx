import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full px-6 md:px-12 py-6 md:py-12 xl:py-4 flex justify-between items-center font-gopher">
      {/* Hamburger Menu - Visible on tablet/mobile */}
      <div className="lg:hidden flex flex-col gap-1.5 p-2 cursor-pointer">
        <span className="w-8 h-[1px] bg-[#223614] block"></span>
        <span className="w-8 h-[1px] bg-[#223614] block"></span>
      </div>

      <Link href="/" className="text-xl md:text-xl lg:text-2xl xl:text-4xl font-medium text-[#223614]">
        Lilac Template
      </Link>
      
      <nav className="hidden lg:flex gap-8">
        <Link href="/blog" className="font-medium text-lg text-[#1a4d2e] hover:opacity-80 transition-opacity">
          Blog
        </Link>
        <Link href="/contact" className="font-medium text-lg text-[#1a4d2e] hover:opacity-80 transition-opacity">
          Contact
        </Link>
      </nav>
    </header>
  );
}
