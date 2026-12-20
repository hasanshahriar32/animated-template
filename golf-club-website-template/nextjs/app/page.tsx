import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Course from '@/components/sections/Course';
import Clubhouse from '@/components/sections/Clubhouse';
import Wind from '@/components/sections/Wind';
import Academy from '@/components/sections/Academy';
import Land from '@/components/sections/Land';
import Membership from '@/components/sections/Membership';
import Fixtures from '@/components/sections/Fixtures';
import Visitors from '@/components/sections/Visitors';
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
        <Course />
        <Clubhouse />
        <Wind />
        <Academy />
        <Land />
        <Membership />
        <Fixtures />
        <Visitors />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
