import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Week from '@/components/sections/Week';
import Room from '@/components/sections/Room';
import Rules from '@/components/sections/Rules';
import Openmic from '@/components/sections/Openmic';
import Alumni from '@/components/sections/Alumni';
import Bar from '@/components/sections/Bar';
import Hire from '@/components/sections/Hire';
import Reviews from '@/components/sections/Reviews';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Week />
        <Room />
        <Rules />
        <Openmic />
        <Alumni />
        <Bar />
        <Hire />
        <Reviews />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
