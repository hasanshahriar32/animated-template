import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Panels from '@/components/sections/Panels';
import Systems from '@/components/sections/Systems';
import Reading from '@/components/sections/Reading';
import Report from '@/components/sections/Report';
import Clinic from '@/components/sections/Clinic';
import Process from '@/components/sections/Process';
import Faq from '@/components/sections/Faq';
import People from '@/components/sections/People';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Panels />
        <Systems />
        <Reading />
        <Report />
        <Clinic />
        <Process />
        <Faq />
        <People />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
