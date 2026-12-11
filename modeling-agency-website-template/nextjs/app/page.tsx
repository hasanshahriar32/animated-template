import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Board from '@/components/sections/Board';
import Spotted from '@/components/sections/Spotted';
import Method from '@/components/sections/Method';
import Develop from '@/components/sections/Develop';
import Shows from '@/components/sections/Shows';
import Promise from '@/components/sections/Promise';
import Network from '@/components/sections/Network';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import SiteFooter from '@/components/sections/SiteFooter';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Board />
        <Spotted />
        <Method />
        <Develop />
        <Shows />
        <Promise />
        <Network />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
