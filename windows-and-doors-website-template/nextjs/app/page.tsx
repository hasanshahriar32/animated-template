import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Range from '@/components/sections/Range';
import Process from '@/components/sections/Process';
import Glass from '@/components/sections/Glass';
import Projects from '@/components/sections/Projects';
import Reviews from '@/components/sections/Reviews';
import Workshop from '@/components/sections/Workshop';
import Feature from '@/components/sections/Feature';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Range />
        <Process />
        <Glass />
        <Projects />
        <Reviews />
        <Workshop />
        <Feature />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
