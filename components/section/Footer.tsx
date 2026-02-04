import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full font-gopher">
      {/* Top Section */}
      <div className="bg-[#fbf6f1] text-[#223614] px-6 py-12 md:py-8 md:pb-20 lg:py-12 lg:pb-28 md:px-8 lg:px-16">
        <div className="max-w-7xl lg:max-w-full mx-auto flex flex-col md:flex-row justify-between gap-12 text-center md:text-left">
          {/* Logo and Address */}
          <div className="flex flex-col gap-6 lg:gap-8 md:w-1/3">
            <h2 className="text-3xl md:text-[32px] lg:text-[42px] font-medium">Lilac Template</h2>
            <div className="flex flex-col gap-1 lg:text-xl">
              <p>123 Example Road</p>
              <p>Minneapolis, MN</p>
            </div>
            <div className="flex flex-col gap-1 lg:mt-4 lg:text-xl">
              <a href="mailto:email@example.com" className="underline decoration-1 underline-offset-4">email@example.com</a>
              <a href="tel:5555555555" className="underline decoration-1 underline-offset-4">(555) 555-5555</a>
            </div>
          </div>

          {/* Right side group: Hours and Find */}
          <div className="flex flex-col md:flex-row gap-12 lg:gap-54">
            {/* Hours Section */}
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-medium">Hours</h3>
              <div className="flex flex-col gap-1">
                <p className='text-lg lg:text-xl'>Monday – Friday</p>
                
                <p className='text-lg lg:text-xl'>10am – 6pm</p>
              </div>
            </div>

            {/* Find Section */}
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-medium">Find</h3>
              <ul className="flex flex-col gap-2 md:text-right">
                <li><a href="/" className="underline decoration-1 text-lg lg:text-xl underline-offset-4">Home</a></li>
                <li><a href="/contact" className="underline decoration-1 text-lg lg:text-xl underline-offset-4">Contact</a></li>
                <li><a href="/blog" className="underline decoration-1 text-lg lg:text-xl underline-offset-4">Blog</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-[#e5e0da] text-black px-6 py-4 md:py-6 lg:py-8 lg:pt-12 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
          {/* Policy Links */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-md md:text-base">
            <a href="/privacy" className="underline decoration-1 underline-offset-4">Privacy & Cookies Policy</a>
            <a href="/estimate" className="underline decoration-1 underline-offset-4">Good Faith Estimate</a>
            <a href="/terms" className="underline decoration-1 underline-offset-4">Website Terms & Conditions</a>
            <a href="/disclaimer" className="underline decoration-1 underline-offset-4">Disclaimer</a>
          </div>

          {/* Credits */}
          <p className="text-md md:text-base">
            Website Template Credits: <a href="https://gobloomcreative.com" className="underline decoration-1 underline-offset-4">Go Bloom Creative</a>
          </p>

          {/* Copyright */}
          <p className="text-md md:text-base lg:mt-4">
            All Rights Reserved © 2024 Your Business Name Here, LLC.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
