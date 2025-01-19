import React from 'react';
import TradeListItem from './TradeListItem';
import { Trade } from '@/types';

interface MarketplaceListingProps {
  trades: Trade[];
}

const MarketplaceListing: React.FC<MarketplaceListingProps> = ({ trades }) => {
  return (
    <>
      {trades.map((trade) => (
        <TradeListItem trade={trade} key={trade._id} />
      ))}
    </>
  );
};

export default MarketplaceListing;
