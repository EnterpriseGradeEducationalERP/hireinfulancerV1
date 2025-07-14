import Layout from '@/components/Layout/Layout';
import HeroSection from '@/components/Home/HeroSection.tsx';
import HowItWorks from '@/components/Home/HowItWorks.tsx';
import FeaturedInfluencers from '@/components/Home/FeaturedInfluencers.tsx';
import Testimonials from '@/components/Home/Testimonials.tsx';
import PlatformStats from '@/components/Home/PlatformStats.tsx';

export default function Index() {
  return (
    <Layout>
      <HeroSection />
      <HowItWorks />
      <FeaturedInfluencers />
      <PlatformStats />
      <Testimonials />
    </Layout>
  );
}