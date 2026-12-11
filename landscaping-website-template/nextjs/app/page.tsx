import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Principles from '@/components/sections/Principles';
import Services from '@/components/sections/Services';
import Wildlife from '@/components/sections/Wildlife';
import Gardens from '@/components/sections/Gardens';
import Materials from '@/components/sections/Materials';
import Seasons from '@/components/sections/Seasons';
import Voices from '@/components/sections/Voices';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Principles />
        <Services />
        <Wildlife />
        <Gardens />
        <Materials />
        <Seasons />
        <Voices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
