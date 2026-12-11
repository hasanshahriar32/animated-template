import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Shelves from '@/components/sections/Shelves';
import Squad from '@/components/sections/Squad';
import Hospital from '@/components/sections/Hospital';
import Tinker from '@/components/sections/Tinker';
import Swap from '@/components/sections/Swap';
import Gifts from '@/components/sections/Gifts';
import Shop from '@/components/sections/Shop';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Shelves />
        <Squad />
        <Hospital />
        <Tinker />
        <Swap />
        <Gifts />
        <Shop />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
