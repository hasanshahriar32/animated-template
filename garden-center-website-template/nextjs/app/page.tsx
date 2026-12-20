import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Grown from '@/components/sections/Grown';
import Seasons from '@/components/sections/Seasons';
import Clinic from '@/components/sections/Clinic';
import Workshops from '@/components/sections/Workshops';
import Cafe from '@/components/sections/Cafe';
import Delivery from '@/components/sections/Delivery';
import Reviews from '@/components/sections/Reviews';
import Club from '@/components/sections/Club';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Grown />
        <Seasons />
        <Clinic />
        <Workshops />
        <Cafe />
        <Delivery />
        <Reviews />
        <Club />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
