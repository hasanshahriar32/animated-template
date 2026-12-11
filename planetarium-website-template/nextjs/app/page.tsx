import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Journey from '@/components/sections/Journey';
import Dome from '@/components/sections/Dome';
import Shows from '@/components/sections/Shows';
import Live from '@/components/sections/Live';
import Roof from '@/components/sections/Roof';
import Schools from '@/components/sections/Schools';
import Nights from '@/components/sections/Nights';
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
        <Journey />
        <Dome />
        <Shows />
        <Live />
        <Roof />
        <Schools />
        <Nights />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
