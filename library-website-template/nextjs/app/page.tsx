import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Spaces from '@/components/sections/Spaces';
import Things from '@/components/sections/Things';
import Week from '@/components/sections/Week';
import Join from '@/components/sections/Join';
import Ask from '@/components/sections/Ask';
import Branches from '@/components/sections/Branches';
import Picks from '@/components/sections/Picks';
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
        <Spaces />
        <Things />
        <Week />
        <Join />
        <Ask />
        <Branches />
        <Picks />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
