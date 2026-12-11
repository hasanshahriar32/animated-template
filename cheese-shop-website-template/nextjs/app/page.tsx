import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Opening from '@/components/sections/Opening';
import Counter from '@/components/sections/Counter';
import Cellar from '@/components/sections/Cellar';
import Milks from '@/components/sections/Milks';
import Cut from '@/components/sections/Cut';
import Farms from '@/components/sections/Farms';
import Tastings from '@/components/sections/Tastings';
import Club from '@/components/sections/Club';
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
        <Counter />
        <Cellar />
        <Milks />
        <Cut />
        <Farms />
        <Tastings />
        <Club />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
