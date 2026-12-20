import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Services from '@/components/sections/Services';
import Moves from '@/components/sections/Moves';
import Process from '@/components/sections/Process';
import Stairs from '@/components/sections/Stairs';
import Crew from '@/components/sections/Crew';
import Storage from '@/components/sections/Storage';
import Areas from '@/components/sections/Areas';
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
        <Services />
        <Moves />
        <Process />
        <Stairs />
        <Crew />
        <Storage />
        <Areas />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
