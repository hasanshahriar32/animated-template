import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Visit from '@/components/sections/Visit';
import Crew from '@/components/sections/Crew';
import Promise from '@/components/sections/Promise';
import Kit from '@/components/sections/Kit';
import Details from '@/components/sections/Details';
import Plans from '@/components/sections/Plans';
import App from '@/components/sections/App';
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
        <Visit />
        <Crew />
        <Promise />
        <Kit />
        <Details />
        <Plans />
        <App />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
