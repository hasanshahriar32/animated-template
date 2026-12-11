import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Rooms from '@/components/sections/Rooms';
import Collection from '@/components/sections/Collection';
import Plans from '@/components/sections/Plans';
import Makers from '@/components/sections/Makers';
import Try from '@/components/sections/Try';
import Repairs from '@/components/sections/Repairs';
import Faq from '@/components/sections/Faq';
import Thursdays from '@/components/sections/Thursdays';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Rooms />
        <Collection />
        <Plans />
        <Makers />
        <Try />
        <Repairs />
        <Faq />
        <Thursdays />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
