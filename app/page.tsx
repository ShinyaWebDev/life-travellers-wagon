import HeroSection from '@/components/home/HeroSection';
import EpisodesPreview from '@/components/home/EpisodesPreview';
import AboutPreview from '@/components/home/AboutPreview';
import PlatformsSection from '@/components/home/PlatformsSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <EpisodesPreview />
      <AboutPreview />
      <PlatformsSection />
    </>
  );
}
