import type { InventoryItem } from "./inventory.types";

export const inventoryItems: InventoryItem[] = [
  {
    id: "inventory-1",
    title: "Vintage Film Camera",
    description:
      "A well-preserved 35mm film camera, ready for its next owner.",
    image:
      "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?auto=format&fit=crop&w=1080&q=80",
    category: "Photography",
    condition: "Very Good",
  },
  {
    id: "inventory-2",
    title: "Contemporary Landscape Painting",
    description:
      "Original landscape artwork with rich colors and a hand-finished frame.",
    image:
      "https://images.unsplash.com/flagged/photo-1572392640988-ba48d1a74457?auto=format&fit=crop&w=1080&q=80",
    category: "Art",
    condition: "Excellent",
  },
];
