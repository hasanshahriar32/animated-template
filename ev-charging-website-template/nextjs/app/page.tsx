import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Hubs from '@/components/sections/Hubs';
import How from '@/components/sections/How';
import Network from '@/components/sections/Network';
import Plans from '@/components/sections/Plans';
import Hosts from '@/components/sections/Hosts';
import Drivers from '@/components/sections/Drivers';
import Towns from '@/components/sections/Towns';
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
        <Hubs />
        <How />
        <Network />
        <Plans />
        <Hosts />
        <Drivers />
        <Towns />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
