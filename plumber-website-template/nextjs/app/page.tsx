import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Services from '@/components/sections/Services';
import Prices from '@/components/sections/Prices';
import Visit from '@/components/sections/Visit';
import Work from '@/components/sections/Work';
import Team from '@/components/sections/Team';
import Heat from '@/components/sections/Heat';
import Reviews from '@/components/sections/Reviews';
import Emergency from '@/components/sections/Emergency';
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
        <Services />
        <Prices />
        <Visit />
        <Work />
        <Team />
        <Heat />
        <Reviews />
        <Emergency />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
