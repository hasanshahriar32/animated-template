import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Stages from '@/components/sections/Stages';
import Restorations from '@/components/sections/Restorations';
import Paths from '@/components/sections/Paths';
import Bench from '@/components/sections/Bench';
import Buildbook from '@/components/sections/Buildbook';
import Handover from '@/components/sections/Handover';
import Marques from '@/components/sections/Marques';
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
        <Stages />
        <Restorations />
        <Paths />
        <Bench />
        <Buildbook />
        <Handover />
        <Marques />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
