import Nav from '@/components/sections/Nav';
import Start from '@/components/sections/Start';
import Fleet from '@/components/sections/Fleet';
import Stands from '@/components/sections/Stands';
import Routes from '@/components/sections/Routes';
import Hire from '@/components/sections/Hire';
import Kit from '@/components/sections/Kit';
import Rides from '@/components/sections/Rides';
import Prices from '@/components/sections/Prices';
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
        <Start />
        <Fleet />
        <Stands />
        <Routes />
        <Hire />
        <Kit />
        <Rides />
        <Prices />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
