import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import Button from "@/components/ui/Button";
import type { InventoryItem } from "@/entities/inventory/inventory.types";
import { useAuctionsStore } from "@/store/useAuctionsStore";

import styles from "./CreateAuctionModal.module.scss";

interface CreateAuctionModalProps {
  item: InventoryItem;
  onClose: () => void;
}

const CreateAuctionModal = ({ item, onClose }: CreateAuctionModalProps) => {
  const [isCreated, setIsCreated] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-auction-title"
      >
        <header className={styles.header}>
          <h2 id="create-auction-title">
            {isCreated ? "Item listed" : "List item for auction"}
          </h2>
          <Button
            text="✖️"
            className={styles.close_button}
            aria-label="Close listing dialog"
            autoFocus
            onClick={onClose}
          />
        </header>

        <div className={styles.content}>
          <section className={styles.item_preview} aria-label="Selected item">
            <img src={item.image} alt={item.title} />
            <div className={styles.item_details}>
              <p>{item.category}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p>Condition: {item.condition}</p>
            </div>
          </section>

          {isCreated ? (
            <div className={styles.success_message} role="status">
              <p>{item.title} is now listed in the auctions.</p>
              <Button
                text="Done"
                className={styles.submit_button}
                onClick={onClose}
              />
            </div>
          ) : (
            <AuctionListingForm
              item={item}
              onCreated={() => setIsCreated(true)}
            />
          )}
        </div>
      </section>
    </div>
  );
};

interface AuctionListingFormProps {
  item: InventoryItem;
  onCreated: () => void;
}

const AuctionListingForm = ({ item, onCreated }: AuctionListingFormProps) => {
  const createAuctionFromInventory = useAuctionsStore(
    (state) => state.createAuctionFromInventory,
  );
  const [startingBid, setStartingBid] = useState("");
  const [durationDays, setDurationDays] = useState("3");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const result = createAuctionFromInventory(
      item.id,
      Number(startingBid),
      Number(durationDays),
    );

    if (!result.success) {
      setErrorMessage(
        result.reason === "ITEM_NOT_FOUND"
          ? "This item is no longer in your inventory."
          : "Enter a valid starting bid and auction duration.",
      );
      return;
    }

    onCreated();
  };

  const startingBidId = `starting-bid-${item.id}`;
  const durationId = `auction-duration-${item.id}`;

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.input_group}>
        <label htmlFor={startingBidId}>Starting bid ($)</label>
        <input
          id={startingBidId}
          name="startingBid"
          type="number"
          min="0.01"
          step="0.01"
          required
          value={startingBid}
          onChange={(event) => setStartingBid(event.target.value)}
          className={styles.input}
          placeholder="e.g. 1000"
        />
      </div>

      <div className={styles.input_group}>
        <label htmlFor={durationId}>Auction duration</label>
        <select
          id={durationId}
          name="durationDays"
          value={durationDays}
          onChange={(event) => setDurationDays(event.target.value)}
          className={styles.input}
        >
          <option value="1">1 day</option>
          <option value="3">3 days</option>
          <option value="7">7 days</option>
          <option value="14">14 days</option>
        </select>
      </div>

      {errorMessage && (
        <p className={styles.error_message} role="alert">
          {errorMessage}
        </p>
      )}

      <Button
        text="List item for auction"
        className={styles.submit_button}
        type="submit"
      />
    </form>
  );
};

export default CreateAuctionModal;
