import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Lineup from '@/components/sections/Lineup';
import Battery from '@/components/sections/Battery';
import Paint from '@/components/sections/Paint';
import Details from '@/components/sections/Details';
import City from '@/components/sections/City';
import Ownership from '@/components/sections/Ownership';
import Service from '@/components/sections/Service';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Opening />
        <Lineup />
        <Battery />
        <Paint />
        <Details />
        <City />
        <Ownership />
        <Service />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
