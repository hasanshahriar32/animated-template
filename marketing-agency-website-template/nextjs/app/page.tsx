import Nav from '@/components/sections/Nav';
import Thesis from '@/components/sections/Thesis';
import Signals from '@/components/sections/Signals';
import Shifts from '@/components/sections/Shifts';
import Field from '@/components/sections/Field';
import Sessions from '@/components/sections/Sessions';
import Voices from '@/components/sections/Voices';
import Report from '@/components/sections/Report';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Thesis />
        <Signals />
        <Shifts />
        <Field />
        <Sessions />
        <Voices />
        <Report />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
