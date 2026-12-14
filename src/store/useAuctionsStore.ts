import { create } from "zustand";
import type { Auction } from "@/entities/auction/auction.types";
import { auctions as initialAuctions } from "@/entities/auction/auction.data";
import { inventoryItems as initialInventoryItems } from "@/entities/inventory/inventory.data";
import type { InventoryItem } from "@/entities/inventory/inventory.types";
import { useBalanceStore } from "@/store/useBalanceStore";

import { validateBid } from "@/features/auction-bidding/model/validateBid";

const initialMyBids = [{ auctionId: "1", bidId: "1" }];

export type PlaceBidResult =
  | { success: true; auction: Auction }
  | {
      success: false;
      reason: "NOT_FOUND" | "FINISHED" | "TOO_LOW" | "INSUFFICIENT_FUNDS";
    };

export type CreateAuctionResult =
  | { success: true; auction: Auction }
  | { success: false; reason: "ITEM_NOT_FOUND" | "INVALID_LISTING" };

export interface MyBid {
  auctionId: string;
  bidId: string;
}

interface AuctionsState {
  auctions: Auction[];
  inventory: InventoryItem[];
  myBids: MyBid[];
  placeBid: (id: string, bid: number, bidderName?: string) => PlaceBidResult;
  createAuctionFromInventory: (
    itemId: string,
    startingBid: number,
    durationDays: number,
  ) => CreateAuctionResult;
  resetAuctions: () => void;
}

export const useAuctionsStore = create<AuctionsState>()((set, get) => ({
  auctions: structuredClone(initialAuctions),
  inventory: structuredClone(initialInventoryItems),
  myBids: structuredClone(initialMyBids),

  placeBid: (id, bid, bidderName = "Me") => {
    const state = get();
    const auction = state.auctions.find((item) => item.id === id);
    if (!auction) {
      return { success: false, reason: "NOT_FOUND" };
    }

    const validationResult = validateBid(auction, bid);
    if (!validationResult.valid) {
      return {
        success: false,
        reason: validationResult.reason,
      };
    }

    const currAuctionHistory = state.myBids.find((el) => el.auctionId === id);
    const currBidHistory = auction.bidHistory.find(
      (el) => el.id === currAuctionHistory?.bidId,
    );
    const amountToPay = currBidHistory ? bid - currBidHistory.amount : bid;
    if (amountToPay <= 0) return { success: false, reason: "TOO_LOW" };

    if (bidderName === "Me") {
      if (!useBalanceStore.getState().payment(amountToPay)) {
        return { success: false, reason: "INSUFFICIENT_FUNDS" };
      }
    }

    const now = Date.now();
    const endTime = new Date(auction.endTime).getTime();
    const remainingTime = endTime - now;
    const shouldExtend = remainingTime > 0 && remainingTime <= 2 * 60 * 1000;
    const newEndTime = shouldExtend
      ? new Date(now + 2 * 60 * 1000).toISOString()
      : auction.endTime;

    const newBidId = String(Date.now());

    const updatedAuction: Auction = {
      ...auction,
      currentBid: bid,
      totalBids: auction.totalBids + 1,
      endTime: newEndTime,
      bidHistory: [
        {
          id: newBidId,
          bidderName,
          amount: bid,
        },
        ...auction.bidHistory,
      ],
    };

    set((state) => ({
      auctions: state.auctions.map((item) =>
        item.id === id ? updatedAuction : item,
      ),
      myBids: [
        ...state.myBids.filter((item) => item.auctionId !== id),
        { auctionId: id, bidId: newBidId },
      ],
    }));

    return { success: true, auction: updatedAuction };
  },

  createAuctionFromInventory: (itemId, startingBid, durationDays) => {
    const state = get();
    const item = state.inventory.find(
      (inventoryItem) => inventoryItem.id === itemId,
    );

    if (!item) {
      return { success: false, reason: "ITEM_NOT_FOUND" };
    }

    if (
      !Number.isFinite(startingBid) ||
      startingBid <= 0 ||
      !Number.isFinite(durationDays) ||
      durationDays <= 0
    ) {
      return { success: false, reason: "INVALID_LISTING" };
    }

    const auction: Auction = {
      ...item,
      id: crypto.randomUUID(),
      currentBid: startingBid,
      startingBid,
      totalBids: 0,
      endTime: new Date(
        Date.now() + durationDays * 24 * 60 * 60 * 1000,
      ).toISOString(),
      seller: "Me",
      bidHistory: [],
    };

    set((currentState) => ({
      auctions: [auction, ...currentState.auctions],
      inventory: currentState.inventory.filter(
        (inventoryItem) => inventoryItem.id !== itemId,
      ),
    }));

    return { success: true, auction };
  },

  resetAuctions: () =>
    set({
      auctions: structuredClone(initialAuctions),
      inventory: structuredClone(initialInventoryItems),
      myBids: structuredClone(initialMyBids),
    }),
}));
