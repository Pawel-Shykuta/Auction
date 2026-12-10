import { useActiveAuction } from "@/hooks/useActiveAuction";
import styles from "./index.module.scss";
import Infoboxes from "./infoboxes";

const LeftContainer = () => {
  const auctions = useActiveAuction();

  return (
    <div className={styles.left_container}>
      <div className={styles.image_container}>
        <img src={auctions?.image} alt={auctions?.title} />
      </div>

      <div className={styles.info_container}>
        <h1>Description</h1>
        <p>{auctions?.description}</p>
        <p>
          This item is in excellent condition and has been carefully verified.
          Includes seller guarantee and verified authenticity. The auction ends
          automatically when the timer reaches zero.
        </p>
      </div>

      <Infoboxes item={auctions} />
    </div>
  );
};
export default LeftContainer;
