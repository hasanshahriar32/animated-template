import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Builds from '@/components/sections/Builds';
import Bench from '@/components/sections/Bench';
import Glass from '@/components/sections/Glass';
import Process from '@/components/sections/Process';
import Promise from '@/components/sections/Promise';
import Players from '@/components/sections/Players';
import Tiers from '@/components/sections/Tiers';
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
        <Builds />
        <Bench />
        <Glass />
        <Process />
        <Promise />
        <Players />
        <Tiers />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
