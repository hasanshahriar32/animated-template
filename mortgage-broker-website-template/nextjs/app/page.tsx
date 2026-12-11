import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Market from '@/components/sections/Market';
import Method from '@/components/sections/Method';
import Included from '@/components/sections/Included';
import Advisers from '@/components/sections/Advisers';
import Stories from '@/components/sections/Stories';
import Switch from '@/components/sections/Switch';
import Offer from '@/components/sections/Offer';
import Faq from '@/components/sections/Faq';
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
        <Market />
        <Method />
        <Included />
        <Advisers />
        <Stories />
        <Switch />
        <Offer />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
