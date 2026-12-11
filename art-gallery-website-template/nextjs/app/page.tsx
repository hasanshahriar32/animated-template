import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Programme from '@/components/sections/Programme';
import Rooms from '@/components/sections/Rooms';
import Artists from '@/components/sections/Artists';
import Screening from '@/components/sections/Screening';
import Relay from '@/components/sections/Relay';
import Journal from '@/components/sections/Journal';
import Pass from '@/components/sections/Pass';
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
        <Programme />
        <Rooms />
        <Artists />
        <Screening />
        <Relay />
        <Journal />
        <Pass />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
