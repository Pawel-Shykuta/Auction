import type { Auction } from "@/entities/auction/auction.types";

export interface InventoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: Auction["category"];
  condition: string;
}
