import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Halls from '@/components/sections/Halls';
import Exhibition from '@/components/sections/Exhibition';
import Drawers from '@/components/sections/Drawers';
import Field from '@/components/sections/Field';
import Learn from '@/components/sections/Learn';
import Lates from '@/components/sections/Lates';
import Support from '@/components/sections/Support';
import Visit from '@/components/sections/Visit';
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
        <Halls />
        <Exhibition />
        <Drawers />
        <Field />
        <Learn />
        <Lates />
        <Support />
        <Visit />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
