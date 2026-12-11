import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Method from '@/components/sections/Method';
import Rooms from '@/components/sections/Rooms';
import Pricing from '@/components/sections/Pricing';
import Projects from '@/components/sections/Projects';
import Diary from '@/components/sections/Diary';
import Letter from '@/components/sections/Letter';
import Snags from '@/components/sections/Snags';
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
        <Method />
        <Rooms />
        <Pricing />
        <Projects />
        <Diary />
        <Letter />
        <Snags />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
