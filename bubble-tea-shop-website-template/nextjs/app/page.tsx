import Nav from '@/components/sections/Nav';
import Drinks from '@/components/sections/Drinks';
import Build from '@/components/sections/Build';
import Pearls from '@/components/sections/Pearls';
import Ritual from '@/components/sections/Ritual';
import Rules from '@/components/sections/Rules';
import Regulars from '@/components/sections/Regulars';
import Drops from '@/components/sections/Drops';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Drinks />
        <Build />
        <Pearls />
        <Ritual />
        <Rules />
        <Regulars />
        <Drops />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
