import Nav from '@/components/sections/Nav';
import Curve from '@/components/sections/Curve';
import Coaches from '@/components/sections/Coaches';
import Disciplines from '@/components/sections/Disciplines';
import App from '@/components/sections/App';
import Stories from '@/components/sections/Stories';
import Challenge from '@/components/sections/Challenge';
import Clubs from '@/components/sections/Clubs';
import Pricing from '@/components/sections/Pricing';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Curve />
        <Coaches />
        <Disciplines />
        <App />
        <Stories />
        <Challenge />
        <Clubs />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
