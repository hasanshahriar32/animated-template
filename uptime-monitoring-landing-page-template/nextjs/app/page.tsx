import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Regions from '@/components/sections/Regions';
import Monitors from '@/components/sections/Monitors';
import Oncall from '@/components/sections/Oncall';
import Status from '@/components/sections/Status';
import Stories from '@/components/sections/Stories';
import Integrations from '@/components/sections/Integrations';
import Setup from '@/components/sections/Setup';
import Faq from '@/components/sections/Faq';
import Pricing from '@/components/sections/Pricing';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Regions />
        <Monitors />
        <Oncall />
        <Status />
        <Stories />
        <Integrations />
        <Setup />
        <Faq />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
