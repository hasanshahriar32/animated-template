import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Beans from '@/components/sections/Beans';
import RoastDays from '@/components/sections/RoastDays';
import Farms from '@/components/sections/Farms';
import Counter from '@/components/sections/Counter';
import Refills from '@/components/sections/Refills';
import Cupping from '@/components/sections/Cupping';
import People from '@/components/sections/People';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main className="page" id="main">
        <Opening />
        <Beans />
        <RoastDays />
        <Farms />
        <Counter />
        <Refills />
        <Cupping />
        <People />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
