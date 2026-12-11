import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Ridges from '@/components/sections/Ridges';
import Stays from '@/components/sections/Stays';
import Night from '@/components/sections/Night';
import Table from '@/components/sections/Table';
import Hosts from '@/components/sections/Hosts';
import Pledge from '@/components/sections/Pledge';
import Arrival from '@/components/sections/Arrival';
import Notes from '@/components/sections/Notes';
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
        <Ridges />
        <Stays />
        <Night />
        <Table />
        <Hosts />
        <Pledge />
        <Arrival />
        <Notes />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
