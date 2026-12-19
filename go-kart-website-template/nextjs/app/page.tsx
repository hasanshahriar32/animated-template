import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Corners from '@/components/sections/Corners';
import Fleet from '@/components/sections/Fleet';
import Racenight from '@/components/sections/Racenight';
import Events from '@/components/sections/Events';
import Academy from '@/components/sections/Academy';
import Leaderboard from '@/components/sections/Leaderboard';
import Paddock from '@/components/sections/Paddock';
import Prices from '@/components/sections/Prices';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Corners />
        <Fleet />
        <Racenight />
        <Events />
        <Academy />
        <Leaderboard />
        <Paddock />
        <Prices />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
