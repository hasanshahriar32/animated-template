import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Programme from '@/components/sections/Programme';
import Booth from '@/components/sections/Booth';
import Rooms from '@/components/sections/Rooms';
import Picks from '@/components/sections/Picks';
import Bar from '@/components/sections/Bar';
import Membership from '@/components/sections/Membership';
import Seasons from '@/components/sections/Seasons';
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
        <Programme />
        <Booth />
        <Rooms />
        <Picks />
        <Bar />
        <Membership />
        <Seasons />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
