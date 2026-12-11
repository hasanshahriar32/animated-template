import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Hours from '@/components/sections/Hours';
import Causes from '@/components/sections/Causes';
import Saturday from '@/components/sections/Saturday';
import Voices from '@/components/sections/Voices';
import Streets from '@/components/sections/Streets';
import Groups from '@/components/sections/Groups';
import Give from '@/components/sections/Give';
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
        <Hours />
        <Causes />
        <Saturday />
        <Voices />
        <Streets />
        <Groups />
        <Give />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
