import Nav from '@/components/sections/Nav';
import Wash from '@/components/sections/Wash';
import Method from '@/components/sections/Method';
import Prices from '@/components/sections/Prices';
import Inside from '@/components/sections/Inside';
import Protect from '@/components/sections/Protect';
import Crew from '@/components/sections/Crew';
import Reviews from '@/components/sections/Reviews';
import Club from '@/components/sections/Club';
import Faq from '@/components/sections/Faq';
import Book from '@/components/sections/Book';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Wash />
        <Method />
        <Prices />
        <Inside />
        <Protect />
        <Crew />
        <Reviews />
        <Club />
        <Faq />
        <Book />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
