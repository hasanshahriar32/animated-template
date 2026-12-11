import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Process from '@/components/sections/Process';
import Crew from '@/components/sections/Crew';
import Heavy from '@/components/sections/Heavy';
import Fund from '@/components/sections/Fund';
import Drops from '@/components/sections/Drops';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Process />
        <Crew />
        <Heavy />
        <Fund />
        <Drops />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
