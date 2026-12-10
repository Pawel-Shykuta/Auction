import Button from "@/components/ui/Button";
import type { InventoryItem } from "@/entities/inventory/inventory.types";

import styles from "./myItemsCard.module.scss";

interface MyItemsCardProps {
  item: InventoryItem;
  onSellNow: () => void;
}

const MyItemsCard = ({ item, onSellNow }: MyItemsCardProps) => {
  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.card_content}
        onClick={onSellNow}
        aria-label={`List ${item.title} for auction`}
      >
        <span className={styles.image_container}>
          <span className={styles.category_container}>
            <span className={styles.badge}>{item.category}</span>
            <span className={`${styles.badge} ${styles.inventory_badge}`}>
              In inventory
            </span>
          </span>
          <img src={item.image} alt="" />
        </span>

        <span className={styles.content}>
          <span className={styles.title} role="heading" aria-level={3}>
            {item.title}
          </span>
          <span className={styles.description}>{item.description}</span>
          <span className={styles.condition}>Condition: {item.condition}</span>
        </span>
      </button>

      <Button
        text="Sell Now"
        className={styles.sell_button}
        onClick={onSellNow}
      />
    </article>
  );
};

export default MyItemsCard;
