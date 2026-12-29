import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Work from '@/components/Work';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import About from '@/components/About';
import Contact from '@/components/Contact';
import EnquiryModal from '@/components/EnquiryModal';
import { AchievementProvider } from '@/components/AchievementTracker';

export default function Home() {
  return (
    <AchievementProvider>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Work />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <EnquiryModal />
    </AchievementProvider>
  );
}
