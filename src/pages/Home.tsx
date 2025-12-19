import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { ImageGrid } from '../components/sections/ImageGrid';
import { Services } from '../components/sections/Services';
import { Stats } from '../components/sections/Stats';
import { HowItWorks } from '../components/sections/HowItWorks';
import { EvenityChecklist } from '../components/sections/EvenityChecklist';

export function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <ImageGrid />
        <Services />
        <Stats />
        <HowItWorks />
        <EvenityChecklist />
      </main>
      <Footer />
    </div>
  );
}

