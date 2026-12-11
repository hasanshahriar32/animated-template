import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Oven from '@/components/sections/Oven';
import Steps from '@/components/sections/Steps';
import Favourites from '@/components/sections/Favourites';
import Shift from '@/components/sections/Shift';
import Why from '@/components/sections/Why';
import Reviews from '@/components/sections/Reviews';
import Cakes from '@/components/sections/Cakes';
import Faq from '@/components/sections/Faq';
import Gift from '@/components/sections/Gift';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Oven />
        <Steps />
        <Favourites />
        <Shift />
        <Why />
        <Reviews />
        <Cakes />
        <Faq />
        <Gift />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
