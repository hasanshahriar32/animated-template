import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Classes from '@/components/sections/Classes';
import Method from '@/components/sections/Method';
import Fifty from '@/components/sections/Fifty';
import Teachers from '@/components/sections/Teachers';
import Bodies from '@/components/sections/Bodies';
import Studio from '@/components/sections/Studio';
import Timetable from '@/components/sections/Timetable';
import Prices from '@/components/sections/Prices';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main className="sheet">
        <Opening />
        <Classes />
        <Method />
        <Fifty />
        <Teachers />
        <Bodies />
        <Studio />
        <Timetable />
        <Prices />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
