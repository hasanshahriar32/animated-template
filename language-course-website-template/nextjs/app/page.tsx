import A from '@/components/sections/A';
import Svg from '@/components/sections/Svg';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Syllabus from '@/components/sections/Syllabus';
import Languages from '@/components/sections/Languages';
import Teachers from '@/components/sections/Teachers';
import Clubs from '@/components/sections/Clubs';
import Voices from '@/components/sections/Voices';
import Trips from '@/components/sections/Trips';
import Level from '@/components/sections/Level';
import Fees from '@/components/sections/Fees';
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
        <Opening />
        <Syllabus />
        <Languages />
        <Teachers />
        <Clubs />
        <Voices />
        <Trips />
        <Level />
        <Fees />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
