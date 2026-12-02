import type { CategorySlug } from '../config/brandAssets';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { CustomizationIntroSection } from '../components/home/CustomizationIntroSection';
import { HeroSection } from '../components/home/HeroSection';
import { OurStorySection } from '../components/home/OurStorySection';

interface HomePageProps {
  onSelectCategory: (category: CategorySlug) => void;
}

export function HomePage({ onSelectCategory }: HomePageProps) {
  return (
    <>
      <HeroSection />
      <CategoriesSection onSelectCategory={onSelectCategory} />
      <CustomizationIntroSection />
      <OurStorySection />
    </>
  );
}
