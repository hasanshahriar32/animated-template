import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Bonds from '@/components/sections/Bonds';
import Materials from '@/components/sections/Materials';
import Rooms from '@/components/sections/Rooms';
import Samples from '@/components/sections/Samples';
import Glazes from '@/components/sections/Glazes';
import Fitters from '@/components/sections/Fitters';
import Service from '@/components/sections/Service';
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
        <Bonds />
        <Materials />
        <Rooms />
        <Samples />
        <Glazes />
        <Fitters />
        <Service />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
