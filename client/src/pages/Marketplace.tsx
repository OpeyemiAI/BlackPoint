import MarketplaceListing from '@/components/trade/MarketplaceListing';
import Footer from '@/components/ui/Footer';
import Navbar from '@/components/ui/Navbar';
import { trades } from '@/data';

export default function Marketplace() {
  return (
    <div className="flex h-[100dvh] flex-col bg-white">
      <Navbar />

      <div className="inner-container mx-auto max-w-7xl flex-1">
        <div className="grid gap-4 lg:grid-cols-3">
          <MarketplaceListing trades={trades} />
        </div>
      </div>

      <Footer />
    </div>
  );
}
