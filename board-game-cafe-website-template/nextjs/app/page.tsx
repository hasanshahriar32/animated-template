import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Library from '@/components/sections/Library';
import Guides from '@/components/sections/Guides';
import Week from '@/components/sections/Week';
import Kitchen from '@/components/sections/Kitchen';
import LongTable from '@/components/sections/LongTable';
import Playtest from '@/components/sections/Playtest';
import Regulars from '@/components/sections/Regulars';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Library />
        <Guides />
        <Week />
        <Kitchen />
        <LongTable />
        <Playtest />
        <Regulars />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
