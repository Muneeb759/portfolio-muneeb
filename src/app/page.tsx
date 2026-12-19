import CTA from '@/components/CTA';
import Clothesline from '@/components/home/Clothesline';
import Doors from '@/components/home/Doors';
import Hero from '@/components/home/Hero';

export default function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <Clothesline />
      <CTA />
    </>
  );
}
