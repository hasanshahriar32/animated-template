import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Moments from '@/components/sections/Moments';
import Test from '@/components/sections/Test';
import Clarity from '@/components/sections/Clarity';
import Aids from '@/components/sections/Aids';
import Compare from '@/components/sections/Compare';
import Team from '@/components/sections/Team';
import Voices from '@/components/sections/Voices';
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
        <Moments />
        <Test />
        <Clarity />
        <Aids />
        <Compare />
        <Team />
        <Voices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
