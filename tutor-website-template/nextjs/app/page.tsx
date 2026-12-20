import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Tutors from '@/components/sections/Tutors';
import Matching from '@/components/sections/Matching';
import Lessons from '@/components/sections/Lessons';
import Belief from '@/components/sections/Belief';
import Notes from '@/components/sections/Notes';
import Voices from '@/components/sections/Voices';
import Prices from '@/components/sections/Prices';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <div className="frame">
        <Nav />
        <main className="main" id="main">
          <Opening />
          <Tutors />
          <Matching />
          <Lessons />
          <Belief />
          <Notes />
          <Voices />
          <Prices />
          <Faq />
          <Contact />
        </main>
        <Footer />
      </div>
      <Motion />
    </>
  );
}
