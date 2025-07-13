import React from 'react';
import TradeListItem from './TradeListItem';
import { Trade } from '@/types';

interface MarketplaceListingProps {
  trades: Trade[];
}

const MarketplaceListing: React.FC<MarketplaceListingProps> = ({ trades }) => {
  // Sort trades by createdAt descending (newest first)
  const sortedTrades = [...trades].sort(
    (a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
  );

  return (
    <>
      {sortedTrades.map((trade) => (
        <TradeListItem trade={trade} key={trade._id} />
      ))}
    </>
  );
};

export default MarketplaceListing;

