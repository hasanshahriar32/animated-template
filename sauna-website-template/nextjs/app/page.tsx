import A from '@/components/sections/A';
import Header from '@/components/sections/Header';
import Arrival from '@/components/sections/Arrival';
import Round from '@/components/sections/Round';
import Saunas from '@/components/sections/Saunas';
import Steam from '@/components/sections/Steam';
import Lake from '@/components/sections/Lake';
import Day from '@/components/sections/Day';
import Table from '@/components/sections/Table';
import House from '@/components/sections/House';
import Passes from '@/components/sections/Passes';
import Questions from '@/components/sections/Questions';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Header />
      <main id="main">
        <Arrival />
        <Round />
        <Saunas />
        <Steam />
        <Lake />
        <Day />
        <Table />
        <House />
        <Passes />
        <Questions />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
