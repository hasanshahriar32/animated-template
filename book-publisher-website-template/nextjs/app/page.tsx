import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import List from '@/components/sections/List';
import Kinds from '@/components/sections/Kinds';
import Made from '@/components/sections/Made';
import Prizes from '@/components/sections/Prizes';
import Editors from '@/components/sections/Editors';
import Shelf from '@/components/sections/Shelf';
import Path from '@/components/sections/Path';
import Faq from '@/components/sections/Faq';
import Subscribe from '@/components/sections/Subscribe';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <List />
        <Kinds />
        <Made />
        <Prizes />
        <Editors />
        <Shelf />
        <Path />
        <Faq />
        <Subscribe />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
