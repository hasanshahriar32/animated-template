import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Practice from '@/components/sections/Practice';
import Principles from '@/components/sections/Principles';
import Matters from '@/components/sections/Matters';
import Offices from '@/components/sections/Offices';
import People from '@/components/sections/People';
import Probono from '@/components/sections/Probono';
import Fees from '@/components/sections/Fees';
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
        <Practice />
        <Principles />
        <Matters />
        <Offices />
        <People />
        <Probono />
        <Fees />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
