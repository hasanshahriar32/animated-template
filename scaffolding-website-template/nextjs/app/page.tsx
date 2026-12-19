import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Services from '@/components/sections/Services';
import Clients from '@/components/sections/Clients';
import Process from '@/components/sections/Process';
import Projects from '@/components/sections/Projects';
import Inspections from '@/components/sections/Inspections';
import Crew from '@/components/sections/Crew';
import Street from '@/components/sections/Street';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <Opening />
        <Services />
        <Clients />
        <Process />
        <Projects />
        <Inspections />
        <Crew />
        <Street />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
