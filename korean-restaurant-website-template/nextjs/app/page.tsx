import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Grill from '@/components/sections/Grill';
import Rooms from '@/components/sections/Rooms';
import Night from '@/components/sections/Night';
import Table from '@/components/sections/Table';
import Stories from '@/components/sections/Stories';
import Banchan from '@/components/sections/Banchan';
import Journey from '@/components/sections/Journey';
import Sets from '@/components/sections/Sets';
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
        <Grill />
        <Rooms />
        <Night />
        <Table />
        <Stories />
        <Banchan />
        <Journey />
        <Sets />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
