import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Trades from '@/components/sections/Trades';
import Stones from '@/components/sections/Stones';
import Banker from '@/components/sections/Banker';
import Masons from '@/components/sections/Masons';
import Work from '@/components/sections/Work';
import Lettering from '@/components/sections/Lettering';
import Lime from '@/components/sections/Lime';
import Reviews from '@/components/sections/Reviews';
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
        <Trades />
        <Stones />
        <Banker />
        <Masons />
        <Work />
        <Lettering />
        <Lime />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
