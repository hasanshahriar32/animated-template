import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Episode from '@/components/sections/Episode';
import Shows from '@/components/sections/Shows';
import Authors from '@/components/sections/Authors';
import Studio from '@/components/sections/Studio';
import Submit from '@/components/sections/Submit';
import Live from '@/components/sections/Live';
import Letters from '@/components/sections/Letters';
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
        <Episode />
        <Shows />
        <Authors />
        <Studio />
        <Submit />
        <Live />
        <Letters />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
