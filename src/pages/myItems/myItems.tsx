import { useCallback, useMemo, useState } from "react";

import AuctionCard from "@/components/auction-list/components/AuctionCard";
import type { InventoryItem } from "@/entities/inventory/inventory.types";
import { useNow } from "@/hooks/useTimer";
import { useAuctionsStore } from "@/store/useAuctionsStore";

import CreateAuctionModal from "./components/create-auction/CreateAuctionModal";
import MyItemsCard from "./components/imyItemsCard/myItemsCard";
import styles from "./myItems.module.scss";

const MyItems = () => {
  const inventory = useAuctionsStore((state) => state.inventory);
  const auctions = useAuctionsStore((state) => state.auctions);
  const myBids = useAuctionsStore((state) => state.myBids);
  const now = useNow();
  const [listingItem, setListingItem] = useState<InventoryItem | null>(null);
  const closeListing = useCallback(() => setListingItem(null), []);

  const myBidAuctions = useMemo(() => {
    const auctionIds = new Set(myBids.map((bid) => bid.auctionId));
    return auctions.filter((auction) => auctionIds.has(auction.id));
  }, [auctions, myBids]);

  return (
    <div className={styles.wrapper}>
      <section className={styles.item_container} aria-labelledby="my-items-title">
        <h1 id="my-items-title">My items</h1>
        {inventory.length > 0 ? (
          <div className={styles.item_list}>
            {inventory.map((item) => (
              <MyItemsCard
                key={item.id}
                item={item}
                onSellNow={() => setListingItem(item)}
              />
            ))}
          </div>
        ) : (
          <p className={styles.empty_state}>Your inventory is empty.</p>
        )}
      </section>

      <section className={styles.item_container} aria-labelledby="my-bids-title">
        <h2 id="my-bids-title">My bids</h2>
        {myBidAuctions.length > 0 ? (
          <div className={styles.item_list}>
            {myBidAuctions.map((auction) => (
              <AuctionCard key={auction.id} auction={auction} now={now} />
            ))}
          </div>
        ) : (
          <p className={styles.empty_state}>You have not placed any bids yet.</p>
        )}
      </section>

      {listingItem && (
        <CreateAuctionModal item={listingItem} onClose={closeListing} />
      )}
    </div>
  );
};

export default MyItems;
