import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Help from '@/components/sections/Help';
import Visit from '@/components/sections/Visit';
import Play from '@/components/sections/Play';
import Home from '@/components/sections/Home';
import Team from '@/components/sections/Team';
import Places from '@/components/sections/Places';
import Stories from '@/components/sections/Stories';
import Fees from '@/components/sections/Fees';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Help />
        <Visit />
        <Play />
        <Home />
        <Team />
        <Places />
        <Stories />
        <Fees />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
