import type { ReactElement } from 'react';
import Footer from '../components/layout/Footer';
import CatalogSection from '../components/store/CatalogSection';
import Hero from '../components/store/Hero';
import NewsletterSection from '../components/store/NewsletterSection';
import PrelovedBanner from '../components/store/PrelovedBanner';
import TickerBand from '../components/store/TickerBand';
import type { CatalogState } from '../types/catalog.js';
import type { Product } from '../types/domain.js';
import type { View } from '../types/ui.js';

interface StorePageProps {
  catalog: CatalogState;
  onAdd: (product: Product, size: string) => void;
  onOpenProduct: (product: Product) => void;
  onNavigate: (view: View) => void;
}

const scrollToCatalog = (): void => {
  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
};

export default function StorePage({ catalog, onAdd, onOpenProduct, onNavigate }: StorePageProps): ReactElement {
  return (
    <>
      <main>
        <Hero total={catalog.total} onExplore={scrollToCatalog} />
        <TickerBand />
        <CatalogSection catalog={catalog} onAdd={onAdd} onOpenProduct={onOpenProduct} />
        <PrelovedBanner onDiscover={() => { catalog.updateFilter('condition', 'uso'); scrollToCatalog(); }} />
        <NewsletterSection onViewOrders={() => { onNavigate('orders'); }} />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
