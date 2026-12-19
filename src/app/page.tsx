import CTA from '@/components/CTA';
import Clothesline from '@/components/home/Clothesline';
import Doors from '@/components/home/Doors';
import Hero from '@/components/home/Hero';
import HomeShell from '@/components/home/HomeShell';

export default function Home() {
  return (
    <HomeShell>
      <Hero />
      <Doors />
      <Clothesline />
      <CTA />
    </HomeShell>
  );
}
