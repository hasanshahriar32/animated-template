import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Crafts from '@/components/sections/Crafts';
import Work from '@/components/sections/Work';
import Gilding from '@/components/sections/Gilding';
import Calligraphy from '@/components/sections/Calligraphy';
import Restoration from '@/components/sections/Restoration';
import Voices from '@/components/sections/Voices';
import Workshops from '@/components/sections/Workshops';
import Studio from '@/components/sections/Studio';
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
        <Crafts />
        <Work />
        <Gilding />
        <Calligraphy />
        <Restoration />
        <Voices />
        <Workshops />
        <Studio />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
