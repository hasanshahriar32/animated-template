import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Sessions from '@/components/sections/Sessions';
import Club from '@/components/sections/Club';
import Cold from '@/components/sections/Cold';
import Deck from '@/components/sections/Deck';
import Kiosk from '@/components/sections/Kiosk';
import Story from '@/components/sections/Story';
import Nights from '@/components/sections/Nights';
import Prices from '@/components/sections/Prices';
import Visit from '@/components/sections/Visit';
import Faq from '@/components/sections/Faq';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Sessions />
        <Club />
        <Cold />
        <Deck />
        <Kiosk />
        <Story />
        <Nights />
        <Prices />
        <Visit />
        <Faq />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
