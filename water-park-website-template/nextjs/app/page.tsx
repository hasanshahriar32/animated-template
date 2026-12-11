import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Rides from '@/components/sections/Rides';
import Zones from '@/components/sections/Zones';
import Band from '@/components/sections/Band';
import AfterDark from '@/components/sections/AfterDark';
import Passes from '@/components/sections/Passes';
import Lessons from '@/components/sections/Lessons';
import Faq from '@/components/sections/Faq';
import Crew from '@/components/sections/Crew';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Rides />
        <Zones />
        <Band />
        <AfterDark />
        <Passes />
        <Lessons />
        <Faq />
        <Crew />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
