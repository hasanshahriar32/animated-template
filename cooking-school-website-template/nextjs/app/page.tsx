import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import School from '@/components/sections/School';
import Courses from '@/components/sections/Courses';
import Doors from '@/components/sections/Doors';
import Teachers from '@/components/sections/Teachers';
import Term from '@/components/sections/Term';
import Notebook from '@/components/sections/Notebook';
import Faq from '@/components/sections/Faq';
import House from '@/components/sections/House';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <School />
        <Courses />
        <Doors />
        <Teachers />
        <Term />
        <Notebook />
        <Faq />
        <House />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
