import Div from '@/components/sections/Div';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Commissions from '@/components/sections/Commissions';
import Process from '@/components/sections/Process';
import Glazes from '@/components/sections/Glazes';
import Classes from '@/components/sections/Classes';
import Makers from '@/components/sections/Makers';
import Membership from '@/components/sections/Membership';
import Shop from '@/components/sections/Shop';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Div />
      <Nav />
      <main id="main">
        <Opening />
        <Commissions />
        <Process />
        <Glazes />
        <Classes />
        <Makers />
        <Membership />
        <Shop />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
