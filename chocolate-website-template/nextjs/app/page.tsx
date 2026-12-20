import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Origins from '@/components/sections/Origins';
import Seasons from '@/components/sections/Seasons';
import Rooms from '@/components/sections/Rooms';
import Counter from '@/components/sections/Counter';
import Letters from '@/components/sections/Letters';
import Classes from '@/components/sections/Classes';
import Journal from '@/components/sections/Journal';
import Questions from '@/components/sections/Questions';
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
        <Seasons />
        <Rooms />
        <Counter />
        <Letters />
        <Classes />
        <Journal />
        <Questions />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
