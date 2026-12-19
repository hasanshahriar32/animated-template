import A from '@/components/sections/A';
import SiteNav from '@/components/sections/SiteNav';
import Opening from '@/components/sections/Opening';
import Rules from '@/components/sections/Rules';
import Together from '@/components/sections/Together';
import Sweep from '@/components/sections/Sweep';
import Steady from '@/components/sections/Steady';
import Reviews from '@/components/sections/Reviews';
import Goals from '@/components/sections/Goals';
import Vault from '@/components/sections/Vault';
import Sunday from '@/components/sections/Sunday';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import SiteFooter from '@/components/sections/SiteFooter';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <SiteNav />
      <main id="main">
        <Opening />
        <Rules />
        <Together />
        <Sweep />
        <Steady />
        <Reviews />
        <Goals />
        <Vault />
        <Sunday />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
