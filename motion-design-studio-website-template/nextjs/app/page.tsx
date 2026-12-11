import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Practice from '@/components/sections/Practice';
import Work from '@/components/sections/Work';
import Tempo from '@/components/sections/Tempo';
import Method from '@/components/sections/Method';
import Voices from '@/components/sections/Voices';
import Studio from '@/components/sections/Studio';
import Lab from '@/components/sections/Lab';
import Engage from '@/components/sections/Engage';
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
        <Work />
        <Tempo />
        <Method />
        <Voices />
        <Studio />
        <Lab />
        <Engage />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
