import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Day from '@/components/sections/Day';
import Faces from '@/components/sections/Faces';
import Start from '@/components/sections/Start';
import Notes from '@/components/sections/Notes';
import Carers from '@/components/sections/Carers';
import Smallprint from '@/components/sections/Smallprint';
import Area from '@/components/sections/Area';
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
        <Day />
        <Faces />
        <Start />
        <Notes />
        <Carers />
        <Smallprint />
        <Area />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
