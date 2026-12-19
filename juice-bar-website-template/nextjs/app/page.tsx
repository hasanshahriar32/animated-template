import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Growers from '@/components/sections/Growers';
import Board from '@/components/sections/Board';
import Press from '@/components/sections/Press';
import Pulp from '@/components/sections/Pulp';
import Case from '@/components/sections/Case';
import Regulars from '@/components/sections/Regulars';
import Seasons from '@/components/sections/Seasons';
import Questions from '@/components/sections/Questions';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Growers />
        <Board />
        <Press />
        <Pulp />
        <Case />
        <Regulars />
        <Seasons />
        <Questions />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
