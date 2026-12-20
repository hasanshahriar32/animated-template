import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Ripe from '@/components/sections/Ripe';
import Picking from '@/components/sections/Picking';
import Grown from '@/components/sections/Grown';
import Snapshots from '@/components/sections/Snapshots';
import Kitchen from '@/components/sections/Kitchen';
import Pass from '@/components/sections/Pass';
import Evenings from '@/components/sections/Evenings';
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
        <Ripe />
        <Picking />
        <Grown />
        <Snapshots />
        <Kitchen />
        <Pass />
        <Evenings />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
