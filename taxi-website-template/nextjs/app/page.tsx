import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Fares from '@/components/sections/Fares';
import Meet from '@/components/sections/Meet';
import Fleet from '@/components/sections/Fleet';
import Hours from '@/components/sections/Hours';
import Drivers from '@/components/sections/Drivers';
import Accounts from '@/components/sections/Accounts';
import Regional from '@/components/sections/Regional';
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
        <Fares />
        <Meet />
        <Fleet />
        <Hours />
        <Drivers />
        <Accounts />
        <Regional />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
