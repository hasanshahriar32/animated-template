import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Rooms from '@/components/sections/Rooms';
import Floors from '@/components/sections/Floors';
import Keys from '@/components/sections/Keys';
import Membership from '@/components/sections/Membership';
import Members from '@/components/sections/Members';
import Programme from '@/components/sections/Programme';
import Around from '@/components/sections/Around';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Opening />
        <Rooms />
        <Floors />
        <Keys />
        <Membership />
        <Members />
        <Programme />
        <Around />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
