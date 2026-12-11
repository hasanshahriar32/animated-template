import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Programs from '@/components/sections/Programs';
import Mentors from '@/components/sections/Mentors';
import Masterclasses from '@/components/sections/Masterclasses';
import Covers from '@/components/sections/Covers';
import Path from '@/components/sections/Path';
import Stage from '@/components/sections/Stage';
import Reviews from '@/components/sections/Reviews';
import Pricing from '@/components/sections/Pricing';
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
        <Programs />
        <Mentors />
        <Masterclasses />
        <Covers />
        <Path />
        <Stage />
        <Reviews />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
