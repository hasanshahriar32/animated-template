import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Treatments from '@/components/sections/Treatments';
import Measure from '@/components/sections/Measure';
import Work from '@/components/sections/Work';
import Studio from '@/components/sections/Studio';
import Process from '@/components/sections/Process';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Aftercare from '@/components/sections/Aftercare';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Treatments />
        <Measure />
        <Work />
        <Studio />
        <Process />
        <Reviews />
        <Faq />
        <Aftercare />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
