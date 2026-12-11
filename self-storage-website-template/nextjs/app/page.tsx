import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Promises from '@/components/sections/Promises';
import ClearRoom from '@/components/sections/ClearRoom';
import Units from '@/components/sections/Units';
import Conditions from '@/components/sections/Conditions';
import MoveIn from '@/components/sections/MoveIn';
import Neighbours from '@/components/sections/Neighbours';
import Extras from '@/components/sections/Extras';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import SiteFooter from '@/components/sections/SiteFooter';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Promises />
        <ClearRoom />
        <Units />
        <Conditions />
        <MoveIn />
        <Neighbours />
        <Extras />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
