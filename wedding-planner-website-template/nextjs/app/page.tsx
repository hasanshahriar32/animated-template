import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Planning from '@/components/sections/Planning';
import Seasons from '@/components/sections/Seasons';
import Handover from '@/components/sections/Handover';
import Day from '@/components/sections/Day';
import Weddings from '@/components/sections/Weddings';
import Planners from '@/components/sections/Planners';
import Words from '@/components/sections/Words';
import Questions from '@/components/sections/Questions';
import Journal from '@/components/sections/Journal';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Planning />
        <Seasons />
        <Handover />
        <Day />
        <Weddings />
        <Planners />
        <Words />
        <Questions />
        <Journal />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
