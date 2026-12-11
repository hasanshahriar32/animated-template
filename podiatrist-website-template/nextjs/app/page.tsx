import SkipLink from '@/components/sections/SkipLink';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Process from '@/components/sections/Process';
import Conditions from '@/components/sections/Conditions';
import GaitLab from '@/components/sections/GaitLab';
import Orthotics from '@/components/sections/Orthotics';
import Stories from '@/components/sections/Stories';
import Team from '@/components/sections/Team';
import HomeVisits from '@/components/sections/HomeVisits';
import Prices from '@/components/sections/Prices';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <SkipLink />
      <div className="frame">
        {" "}
        <Navigation />
        <main id="main">
          {" "}
          <Opening />
          {" "}
          {" "}
          <Process />
          {" "}
          {" "}
          <Conditions />
          {" "}
          {" "}
          <GaitLab />
          {" "}
          {" "}
          <Orthotics />
          {" "}
          {" "}
          <Stories />
          {" "}
          {" "}
          <Team />
          {" "}
          {" "}
          <HomeVisits />
          {" "}
          {" "}
          <Prices />
          {" "}
          {" "}
          <Faq />
          {" "}
          {" "}
          <Contact />
        </main>
        {" "}
        {" "}
        <Footer />
      </div>
      <Motion />
    </>
  );
}
