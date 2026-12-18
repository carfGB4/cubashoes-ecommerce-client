import Hero from '../components/store/Hero.jsx';
import TickerBand from '../components/store/TickerBand.jsx';
import CatalogSection from '../components/store/CatalogSection.jsx';
import PrelovedBanner from '../components/store/PrelovedBanner.jsx';
import NewsletterSection from '../components/store/NewsletterSection.jsx';
import Footer from '../components/layout/Footer.jsx';

const scrollToCatalog = () => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });

export default function StorePage({ catalog, onAdd, onOpenProduct, onNavigate }) {
  return (
    <>
      <main>
        <Hero total={catalog.total} onExplore={scrollToCatalog} />
        <TickerBand />
        <CatalogSection catalog={catalog} onAdd={onAdd} onOpenProduct={onOpenProduct} />
        <PrelovedBanner onDiscover={() => { catalog.updateFilter('condition', 'uso'); scrollToCatalog(); }} />
        <NewsletterSection onViewOrders={() => onNavigate('orders')} />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
