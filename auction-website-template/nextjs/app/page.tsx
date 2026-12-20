import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Sales from '@/components/sections/Sales';
import Lots from '@/components/sections/Lots';
import Hammer from '@/components/sections/Hammer';
import Valuation from '@/components/sections/Valuation';
import Results from '@/components/sections/Results';
import Departments from '@/components/sections/Departments';
import Letters from '@/components/sections/Letters';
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
        <Sales />
        <Lots />
        <Hammer />
        <Valuation />
        <Results />
        <Departments />
        <Letters />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
