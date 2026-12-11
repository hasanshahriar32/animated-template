import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Dough from '@/components/sections/Dough';
import Rule from '@/components/sections/Rule';
import Pies from '@/components/sections/Pies';
import Slices from '@/components/sections/Slices';
import People from '@/components/sections/People';
import Nights from '@/components/sections/Nights';
import Corner from '@/components/sections/Corner';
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
        <Dough />
        <Rule />
        <Pies />
        <Slices />
        <People />
        <Nights />
        <Corner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
