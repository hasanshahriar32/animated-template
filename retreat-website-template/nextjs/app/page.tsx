import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Practice from '@/components/sections/Practice';
import House from '@/components/sections/House';
import Together from '@/components/sections/Together';
import Retreats from '@/components/sections/Retreats';
import Day from '@/components/sections/Day';
import Teachers from '@/components/sections/Teachers';
import Rooms from '@/components/sections/Rooms';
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
        <Practice />
        <House />
        <Together />
        <Retreats />
        <Day />
        <Teachers />
        <Rooms />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
