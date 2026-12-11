import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Finishes from '@/components/sections/Finishes';
import Layers from '@/components/sections/Layers';
import Studio from '@/components/sections/Studio';
import Artists from '@/components/sections/Artists';
import File from '@/components/sections/File';
import Prices from '@/components/sections/Prices';
import Club from '@/components/sections/Club';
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
        <Finishes />
        <Layers />
        <Studio />
        <Artists />
        <File />
        <Prices />
        <Club />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
