import React, { useState } from 'react';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { MenuSection } from './components/MenuSection';
import { ComboSection } from './components/ComboSection';
import { StorySection } from './components/StorySection';
import { StatsSection } from './components/StatsSection';
import { ProductionSection } from './components/ProductionSection';
import { MeatSection } from './components/MeatSection';
import { RegionalSection } from './components/RegionalSection';
import { LocationsSection } from './components/LocationsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { DeliverySection } from './components/DeliverySection';
import { SocialSection } from './components/SocialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { QuickOrderModal } from './components/QuickOrderModal';
import { MenuItem, ComboItem } from './types';

export function App() {
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedOrderItem, setSelectedOrderItem] = useState<MenuItem | ComboItem | null>(null);

  const handleOpenOrderModal = (item?: MenuItem | ComboItem) => {
    setSelectedOrderItem(item || null);
    setOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setOrderModalOpen(false);
    setSelectedOrderItem(null);
  };

  return (
    <div className="min-h-screen bg-brand-darker text-brand-cream relative selection:bg-brand-orange selection:text-white font-sans">
      {/* Ambient Cursor Glow (Desktop only) */}
      <CursorGlow />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenOrderModal={() => handleOpenOrderModal()} />

      {/* Hero Section */}
      <main>
        <Hero onOpenOrderModal={() => handleOpenOrderModal()} />

        {/* Kinetic Marquee Ticker */}
        <Marquee />

        {/* Food Menu Section with Categories & Filtering */}
        <MenuSection onSelectItem={(item) => handleOpenOrderModal(item)} />

        {/* Combo Section ("UZMI EKIPU. UZMI COMBO.") */}
        <ComboSection onSelectCombo={(combo) => handleOpenOrderModal(combo)} />

        {/* Story Section ("OD MALOG KIOSKA DO VELIKE PRIČE.") */}
        <StorySection />

        {/* Stats Section with Viewport Counters */}
        <StatsSection />

        {/* Production Section ("NIJE SAMO DONER.") */}
        <ProductionSection />

        {/* Meat Section ("6 TONA. SVAKI DAN.") */}
        <MeatSection />

        {/* Regional Expansion Section ("IZ HERCEGOVINE PREMA REGIJI.") */}
        <RegionalSection />

        {/* Locations Section ("PRONAĐI SVOG ŽEKSA.") */}
        <LocationsSection />

        {/* Reviews Section ("KAŽU DA JE DOBAR.") */}
        <ReviewsSection />

        {/* Delivery & Korpa Section ("GLADAN?") */}
        <DeliverySection onOpenOrderModal={() => handleOpenOrderModal()} />

        {/* Social Feed Section ("PRATI ŽEKSA.") */}
        <SocialSection />

        {/* Contact Form Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Bottom Nav & Back to Top */}
      <FloatingActions onOpenOrderModal={() => handleOpenOrderModal()} />

      {/* Quick Order / Customizer Modal */}
      <QuickOrderModal
        isOpen={orderModalOpen}
        onClose={handleCloseOrderModal}
        selectedItem={selectedOrderItem}
      />
    </div>
  );
}

export default App;
