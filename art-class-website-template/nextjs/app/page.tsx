import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Method from '@/components/sections/Method';
import Courses from '@/components/sections/Courses';
import Evening from '@/components/sections/Evening';
import Path from '@/components/sections/Path';
import Wall from '@/components/sections/Wall';
import Tutors from '@/components/sections/Tutors';
import Kit from '@/components/sections/Kit';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Method />
        <Courses />
        <Evening />
        <Path />
        <Wall />
        <Tutors />
        <Kit />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
