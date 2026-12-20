import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Rooms from '@/components/sections/Rooms';
import Climb from '@/components/sections/Climb';
import Stage from '@/components/sections/Stage';
import Chart from '@/components/sections/Chart';
import Bar from '@/components/sections/Bar';
import Key from '@/components/sections/Key';
import Parties from '@/components/sections/Parties';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Rooms />
        <Climb />
        <Stage />
        <Chart />
        <Bar />
        <Key />
        <Parties />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
