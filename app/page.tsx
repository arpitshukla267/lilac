import React from 'react';
import Header from '@/components/section/Header';
import Hero from '@/components/section/Hero';
import Specialties from '@/components/section/Specialties';
import GetInTouch from '@/components/section/GetInTouch';
import GetInTouch_mobile from '@/components/section/GetInTouch_mobile';
import WorkWithMe from '@/components/section/WorkWithMe';
import WorkWithMe_mobile from '@/components/section/WorkWithMe_mobile';
import LetsChat from '@/components/section/LetsChat';
import FAQs from '@/components/section/FAQs';
import ProfessionalBackground from '@/components/section/ProfessionalBackground';
import GetStarted from '@/components/section/GetStarted';
import LetsChat_mobile from '@/components/section/LetsChat_mobile';
import Footer from '@/components/section/Footer';

export default function Page() {
  return (
    <div className="min-h-screen bg-[#fbf6f1]">
      <Header />
      <Hero />
      <div className="md:hidden">
        <GetInTouch_mobile />
      </div>
      <div className="hidden md:block">
        <GetInTouch />
      </div>
      <Specialties />
      <div className="md:hidden">
        <WorkWithMe_mobile />
      </div>
      <div className="hidden md:block">
        <WorkWithMe />
      </div>
      <div>
        <LetsChat />
      </div>
      <div>
        <FAQs />
      </div>
      <div>
        <ProfessionalBackground />
      </div>
      <div>
        <GetStarted />
      </div>
      <Footer />
    </div>
  );
}