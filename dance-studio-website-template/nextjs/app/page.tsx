import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Styles from '@/components/sections/Styles';
import FirstClass from '@/components/sections/FirstClass';
import Timetable from '@/components/sections/Timetable';
import Teachers from '@/components/sections/Teachers';
import Showcase from '@/components/sections/Showcase';
import Voices from '@/components/sections/Voices';
import Pricing from '@/components/sections/Pricing';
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
        <Styles />
        <FirstClass />
        <Timetable />
        <Teachers />
        <Showcase />
        <Voices />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
