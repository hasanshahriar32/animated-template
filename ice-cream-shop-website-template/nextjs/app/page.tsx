import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Flavours from '@/components/sections/Flavours';
import Morning from '@/components/sections/Morning';
import Questions from '@/components/sections/Questions';
import Prices from '@/components/sections/Prices';
import Neighbours from '@/components/sections/Neighbours';
import School from '@/components/sections/School';
import Club from '@/components/sections/Club';
import Reviews from '@/components/sections/Reviews';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Flavours />
        <Morning />
        <Questions />
        <Prices />
        <Neighbours />
        <School />
        <Club />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
