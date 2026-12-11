import Nav from '@/components/sections/Nav';
import Rooms from '@/components/sections/Rooms';
import Making from '@/components/sections/Making';
import Garden from '@/components/sections/Garden';
import Settling from '@/components/sections/Settling';
import Kitchen from '@/components/sections/Kitchen';
import Faq from '@/components/sections/Faq';
import Fees from '@/components/sections/Fees';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Rooms />
        <Making />
        <Garden />
        <Settling />
        <Kitchen />
        <Faq />
        <Fees />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
