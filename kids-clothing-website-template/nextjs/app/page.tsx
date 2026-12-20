import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Drop from '@/components/sections/Drop';
import Sizes from '@/components/sections/Sizes';
import Handed from '@/components/sections/Handed';
import Fabrics from '@/components/sections/Fabrics';
import Mending from '@/components/sections/Mending';
import Bundles from '@/components/sections/Bundles';
import Visit from '@/components/sections/Visit';
import Reviews from '@/components/sections/Reviews';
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
        <Drop />
        <Sizes />
        <Handed />
        <Fabrics />
        <Mending />
        <Bundles />
        <Visit />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
