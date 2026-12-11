import Svg from '@/components/sections/Svg';
import Nav from '@/components/sections/Nav';
import Roof from '@/components/sections/Roof';
import Leagues from '@/components/sections/Leagues';
import Kitchen from '@/components/sections/Kitchen';
import Glow from '@/components/sections/Glow';
import Fame from '@/components/sections/Fame';
import Parties from '@/components/sections/Parties';
import Rookie from '@/components/sections/Rookie';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Svg />
      <Nav />
      <main>
        <Roof />
        <Leagues />
        <Kitchen />
        <Glow />
        <Fame />
        <Parties />
        <Rookie />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
