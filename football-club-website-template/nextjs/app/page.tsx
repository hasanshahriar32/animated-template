import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Squads from '@/components/sections/Squads';
import Week from '@/components/sections/Week';
import Promises from '@/components/sections/Promises';
import Fixtures from '@/components/sections/Fixtures';
import Coaches from '@/components/sections/Coaches';
import Join from '@/components/sections/Join';
import Voices from '@/components/sections/Voices';
import Fees from '@/components/sections/Fees';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Opening />
        <Squads />
        <Week />
        <Promises />
        <Fixtures />
        <Coaches />
        <Join />
        <Voices />
        <Fees />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
