import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Fleet from '@/components/sections/Fleet';
import Handover from '@/components/sections/Handover';
import Drives from '@/components/sections/Drives';
import Seasons from '@/components/sections/Seasons';
import Included from '@/components/sections/Included';
import Rates from '@/components/sections/Rates';
import Desk from '@/components/sections/Desk';
import Notes from '@/components/sections/Notes';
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
        <Fleet />
        <Handover />
        <Drives />
        <Seasons />
        <Included />
        <Rates />
        <Desk />
        <Notes />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
