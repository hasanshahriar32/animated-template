import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Callout from '@/components/sections/Callout';
import Services from '@/components/sections/Services';
import Recovery from '@/components/sections/Recovery';
import Coverage from '@/components/sections/Coverage';
import Crew from '@/components/sections/Crew';
import Fleets from '@/components/sections/Fleets';
import Voices from '@/components/sections/Voices';
import Plans from '@/components/sections/Plans';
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
        <Callout />
        <Services />
        <Recovery />
        <Coverage />
        <Crew />
        <Fleets />
        <Voices />
        <Plans />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
