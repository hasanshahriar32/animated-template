import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Parcels from '@/components/sections/Parcels';
import Process from '@/components/sections/Process';
import Workshop from '@/components/sections/Workshop';
import Inside from '@/components/sections/Inside';
import Materials from '@/components/sections/Materials';
import Prices from '@/components/sections/Prices';
import Samples from '@/components/sections/Samples';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main className="shell">
        <Opening />
        <Parcels />
        <Process />
        <Workshop />
        <Inside />
        <Materials />
        <Prices />
        <Samples />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
