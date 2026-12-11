import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Menu from '@/components/sections/Menu';
import Smash from '@/components/sections/Smash';
import Pickles from '@/components/sections/Pickles';
import Room from '@/components/sections/Room';
import Nights from '@/components/sections/Nights';
import Rules from '@/components/sections/Rules';
import Faq from '@/components/sections/Faq';
import Talk from '@/components/sections/Talk';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Menu />
        <Smash />
        <Pickles />
        <Room />
        <Nights />
        <Rules />
        <Faq />
        <Talk />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
