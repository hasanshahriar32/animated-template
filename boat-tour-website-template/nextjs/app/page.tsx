import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Trips from '@/components/sections/Trips';
import Route from '@/components/sections/Route';
import Fleet from '@/components/sections/Fleet';
import Onboard from '@/components/sections/Onboard';
import Crew from '@/components/sections/Crew';
import Charter from '@/components/sections/Charter';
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
        <Trips />
        <Route />
        <Fleet />
        <Onboard />
        <Crew />
        <Charter />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
