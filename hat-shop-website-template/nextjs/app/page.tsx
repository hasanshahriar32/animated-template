import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Shapes from '@/components/sections/Shapes';
import Process from '@/components/sections/Process';
import Materials from '@/components/sections/Materials';
import Txapela from '@/components/sections/Txapela';
import Occasions from '@/components/sections/Occasions';
import Restore from '@/components/sections/Restore';
import Atelier from '@/components/sections/Atelier';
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
        <Shapes />
        <Process />
        <Materials />
        <Txapela />
        <Occasions />
        <Restore />
        <Atelier />
        <Voices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
