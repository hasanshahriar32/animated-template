import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Services from '@/components/sections/Services';
import Signs from '@/components/sections/Signs';
import Visit from '@/components/sections/Visit';
import Report from '@/components/sections/Report';
import Crew from '@/components/sections/Crew';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Rooftops from '@/components/sections/Rooftops';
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
        <Signs />
        <Visit />
        <Report />
        <Crew />
        <Reviews />
        <Faq />
        <Rooftops />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
