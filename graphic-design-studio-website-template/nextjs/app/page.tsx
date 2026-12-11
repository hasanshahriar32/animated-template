import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Work from '@/components/sections/Work';
import Method from '@/components/sections/Method';
import Make from '@/components/sections/Make';
import Process from '@/components/sections/Process';
import PrintRoom from '@/components/sections/PrintRoom';
import Studio from '@/components/sections/Studio';
import Voices from '@/components/sections/Voices';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Work />
        <Method />
        <Make />
        <Process />
        <PrintRoom />
        <Studio />
        <Voices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
