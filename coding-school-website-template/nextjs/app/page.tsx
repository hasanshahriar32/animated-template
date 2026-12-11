import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import Carry from '@/components/sections/Carry';
import Course from '@/components/sections/Course';
import Week from '@/components/sections/Week';
import Mentors from '@/components/sections/Mentors';
import Projects from '@/components/sections/Projects';
import Stories from '@/components/sections/Stories';
import Taster from '@/components/sections/Taster';
import Fees from '@/components/sections/Fees';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Hero />
        <Carry />
        <Course />
        <Week />
        <Mentors />
        <Projects />
        <Stories />
        <Taster />
        <Fees />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
