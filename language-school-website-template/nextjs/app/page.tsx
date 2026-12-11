import A from '@/components/sections/A';
import Svg from '@/components/sections/Svg';
import Navigation from '@/components/sections/Navigation';
import Languages from '@/components/sections/Languages';
import Levels from '@/components/sections/Levels';
import Week from '@/components/sections/Week';
import Trial from '@/components/sections/Trial';
import Prices from '@/components/sections/Prices';
import Overheard from '@/components/sections/Overheard';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Svg />
      <Navigation />
      <main id="main">
        <Languages />
        <Levels />
        <Week />
        <Trial />
        <Prices />
        <Overheard />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
