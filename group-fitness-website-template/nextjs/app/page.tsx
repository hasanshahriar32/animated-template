import Svg from '@/components/sections/Svg';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Classes from '@/components/sections/Classes';
import Arc from '@/components/sections/Arc';
import Room from '@/components/sections/Room';
import Coaches from '@/components/sections/Coaches';
import Week from '@/components/sections/Week';
import Rewind from '@/components/sections/Rewind';
import Passes from '@/components/sections/Passes';
import Regulars from '@/components/sections/Regulars';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Svg />
      <Nav />
      <main id="main">
        <Opening />
        <Classes />
        <Arc />
        <Room />
        <Coaches />
        <Week />
        <Rewind />
        <Passes />
        <Regulars />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
