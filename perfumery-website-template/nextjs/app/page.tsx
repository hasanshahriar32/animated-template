import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Origins from '@/components/sections/Origins';
import Shelf from '@/components/sections/Shelf';
import Cabinet from '@/components/sections/Cabinet';
import Accord from '@/components/sections/Accord';
import Resting from '@/components/sections/Resting';
import Noses from '@/components/sections/Noses';
import Questions from '@/components/sections/Questions';
import BlindSet from '@/components/sections/BlindSet';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Origins />
        <Shelf />
        <Cabinet />
        <Accord />
        <Resting />
        <Noses />
        <Questions />
        <BlindSet />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
