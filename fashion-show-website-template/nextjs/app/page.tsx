import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Runway from '@/components/sections/Runway';
import Manifesto from '@/components/sections/Manifesto';
import Venues from '@/components/sections/Venues';
import Passes from '@/components/sections/Passes';
import Street from '@/components/sections/Street';
import Week from '@/components/sections/Week';
import Debuts from '@/components/sections/Debuts';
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
        <Runway />
        <Manifesto />
        <Venues />
        <Passes />
        <Street />
        <Week />
        <Debuts />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
