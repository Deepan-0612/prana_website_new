import type { CategorySlug } from '../config/brandAssets';
import { CollectionSection } from '../components/home/CollectionSection';

interface ShopPageProps {
  selectedCategory: CategorySlug;
  onSelectCategory: (category: CategorySlug) => void;
}

export function ShopPage({
  selectedCategory,
  onSelectCategory,
}: ShopPageProps) {
  return (
    <CollectionSection
      selectedCategory={selectedCategory}
      onSelectCategory={onSelectCategory}
    />
  );
}
