import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Shelf from '@/components/sections/Shelf';
import Setup from '@/components/sections/Setup';
import Room from '@/components/sections/Room';
import Evenings from '@/components/sections/Evenings';
import Bench from '@/components/sections/Bench';
import Secondspin from '@/components/sections/Secondspin';
import Trial from '@/components/sections/Trial';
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
        <Shelf />
        <Setup />
        <Room />
        <Evenings />
        <Bench />
        <Secondspin />
        <Trial />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
