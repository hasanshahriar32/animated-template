import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Bench from '@/components/sections/Bench';
import Rules from '@/components/sections/Rules';
import Steps from '@/components/sections/Steps';
import Services from '@/components/sections/Services';
import Team from '@/components/sections/Team';
import Post from '@/components/sections/Post';
import Plans from '@/components/sections/Plans';
import Reviews from '@/components/sections/Reviews';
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
        <Bench />
        <Rules />
        <Steps />
        <Services />
        <Team />
        <Post />
        <Plans />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
