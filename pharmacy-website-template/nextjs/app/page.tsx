import Nav from '@/components/sections/Nav';
import Packs from '@/components/sections/Packs';
import Clinic from '@/components/sections/Clinic';
import Jabs from '@/components/sections/Jabs';
import Shop from '@/components/sections/Shop';
import Delivery from '@/components/sections/Delivery';
import People from '@/components/sections/People';
import Story from '@/components/sections/Story';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Packs />
        <Clinic />
        <Jabs />
        <Shop />
        <Delivery />
        <People />
        <Story />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
