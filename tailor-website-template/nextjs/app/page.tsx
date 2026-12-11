import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Cloth from '@/components/sections/Cloth';
import Fittings from '@/components/sections/Fittings';
import Cutters from '@/components/sections/Cutters';
import Cut from '@/components/sections/Cut';
import Commissions from '@/components/sections/Commissions';
import Visits from '@/components/sections/Visits';
import Archive from '@/components/sections/Archive';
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
        <Cloth />
        <Fittings />
        <Cutters />
        <Cut />
        <Commissions />
        <Visits />
        <Archive />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
