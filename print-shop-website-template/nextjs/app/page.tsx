import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Counter from '@/components/sections/Counter';
import Paper from '@/components/sections/Paper';
import Posters from '@/components/sections/Posters';
import Jobs from '@/components/sections/Jobs';
import Finishing from '@/components/sections/Finishing';
import Recycled from '@/components/sections/Recycled';
import Preflight from '@/components/sections/Preflight';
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
        <Counter />
        <Paper />
        <Posters />
        <Jobs />
        <Finishing />
        <Recycled />
        <Preflight />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
