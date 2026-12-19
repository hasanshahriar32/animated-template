import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Services from '@/components/sections/Services';
import Callout from '@/components/sections/Callout';
import Quote from '@/components/sections/Quote';
import Rules from '@/components/sections/Rules';
import Family from '@/components/sections/Family';
import Rekey from '@/components/sections/Rekey';
import Promises from '@/components/sections/Promises';
import Reviews from '@/components/sections/Reviews';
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
        <Services />
        <Callout />
        <Quote />
        <Rules />
        <Family />
        <Rekey />
        <Promises />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
