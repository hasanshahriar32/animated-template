import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import House from '@/components/sections/House';
import Rooms from '@/components/sections/Rooms';
import Hours from '@/components/sections/Hours';
import Table from '@/components/sections/Table';
import Sea from '@/components/sections/Sea';
import Harbour from '@/components/sections/Harbour';
import Faq from '@/components/sections/Faq';
import Guestbook from '@/components/sections/Guestbook';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <House />
        <Rooms />
        <Hours />
        <Table />
        <Sea />
        <Harbour />
        <Faq />
        <Guestbook />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
