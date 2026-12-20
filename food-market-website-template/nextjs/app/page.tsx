import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Lineup from '@/components/sections/Lineup';
import Table from '@/components/sections/Table';
import Zones from '@/components/sections/Zones';
import Passes from '@/components/sections/Passes';
import Graduates from '@/components/sections/Graduates';
import Voices from '@/components/sections/Voices';
import Code from '@/components/sections/Code';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Opening />
        <Lineup />
        <Table />
        <Zones />
        <Passes />
        <Graduates />
        <Voices />
        <Code />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
