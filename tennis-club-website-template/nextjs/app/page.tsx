import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Play from '@/components/sections/Play';
import Courts from '@/components/sections/Courts';
import Season from '@/components/sections/Season';
import Coaches from '@/components/sections/Coaches';
import Voices from '@/components/sections/Voices';
import Membership from '@/components/sections/Membership';
import Clubhouse from '@/components/sections/Clubhouse';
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
        <Play />
        <Courts />
        <Season />
        <Coaches />
        <Voices />
        <Membership />
        <Clubhouse />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
