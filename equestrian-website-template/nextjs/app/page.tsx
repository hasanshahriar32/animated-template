import A from '@/components/sections/A';
import Top from '@/components/sections/Top';
import Opening from '@/components/sections/Opening';
import Grounds from '@/components/sections/Grounds';
import Method from '@/components/sections/Method';
import Herd from '@/components/sections/Herd';
import Rides from '@/components/sections/Rides';
import Livery from '@/components/sections/Livery';
import Clinics from '@/components/sections/Clinics';
import Statement from '@/components/sections/Statement';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Top />
      <main id="main">
        <Opening />
        <Grounds />
        <Method />
        <Herd />
        <Rides />
        <Livery />
        <Clinics />
        <Statement />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
