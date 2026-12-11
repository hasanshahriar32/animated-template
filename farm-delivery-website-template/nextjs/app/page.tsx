import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Box from '@/components/sections/Box';
import Growers from '@/components/sections/Growers';
import Day from '@/components/sections/Day';
import Returns from '@/components/sections/Returns';
import Promises from '@/components/sections/Promises';
import Boxes from '@/components/sections/Boxes';
import Recipes from '@/components/sections/Recipes';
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
        <Box />
        <Growers />
        <Day />
        <Returns />
        <Promises />
        <Boxes />
        <Recipes />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
