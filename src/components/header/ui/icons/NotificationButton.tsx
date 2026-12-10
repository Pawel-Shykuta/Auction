import { useEffect, useRef } from "react";
import { useNotificationsUiStore } from "@/store/useNotificationsUiStore";
import { BiBell } from "react-icons/bi";
import Button from "@/components/ui/Button";
import MessageMenu from "../messageMenu/messageMenu";
import styles from "./icons.module.scss";
import { useMessageStore } from "@/store/useMessageStore";

const NotificationButton = () => {
  const showMessage = useNotificationsUiStore((state) => state.showMessage);
  const { countMessage, countMessageReset } = useMessageStore();

  const changeShowMessage = useNotificationsUiStore(
    (state) => state.changeShowMessage,
  );
  const closeShowMessage = useNotificationsUiStore(
    (state) => state.closeShowMessage,
  );

  const windowRef = useRef<HTMLDivElement>(null);

  const changeShowMessageFun = () => {
    changeShowMessage();
    countMessageReset();
  };

  useEffect(() => {
    const closeMessageWindow = (event: MouseEvent) => {
      if (
        windowRef.current &&
        !windowRef.current.contains(event.target as Node)
      ) {
        closeShowMessage();
      }
    };

    const closeOnScroll = () => {
      closeShowMessage();
    };

    document.addEventListener("mousedown", closeMessageWindow);
    window.addEventListener("scroll", closeOnScroll);

    return () => {
      document.removeEventListener("mousedown", closeMessageWindow);
      window.removeEventListener("scroll", closeOnScroll);
    };
  }, [closeShowMessage]);

  return (
    <div className={styles.iconsWrapper} ref={windowRef}>
      <Button
        className={`${styles.iconButton} ${styles.iconsWrapper}`}
        aria-label="Notifications"
        aria-expanded={showMessage}
        onClick={changeShowMessageFun}
      >
        <BiBell className={styles.icon} />

        <p>Notifications</p>

        {countMessage > 0 && (
          <span className={styles.messageCount}>{countMessage}</span>
        )}
      </Button>
      {showMessage && <MessageMenu />}
    </div>
  );
};

export default NotificationButton;
