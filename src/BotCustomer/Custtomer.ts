import { useAuctionsStore } from "@/store/useAuctionsStore";
import { useMessageStore } from "@/store/useMessageStore";

const CustomerBrain = (id: string) => {
  const Timer = Math.floor(Math.random() * 8000);

  setTimeout(() => {
    const state = useAuctionsStore.getState();
    const addMessage = useMessageStore.getState().addMessage;

    const item = state.auctions.find((el) => el.id === id);
    if (!item) return;

    const isActive = new Date(item.endTime).getTime() > Date.now();
    if (!isActive) return;

    const MaxPrice = item.startingBid * Number((Math.random() * 5).toFixed(1));
    const Bid = item.currentBid + 50 + Math.floor(Math.random() * 1000);
    const Names = [
      "Oleksandr",
      "Alex",
      "Dniel",
      "Pavlo",
      "Anna",
      "Sophia",
      "Timo",
      "Barbara",
      "Anatoliy",
      "Bogdan",
    ];
    const userName = Names[Math.floor(Math.random() * Names.length)];

    if (Bid <= MaxPrice) {
      state.placeBid(id, Bid, userName);

      addMessage({
        id: Date.now(),
        auctionId: item.id,
        heading: "Your bid has been outbid",
        description: item.description,
        date: "Just now",
        link: "",
      });
    } else {
      return;
    }
  }, Timer);
};

export default CustomerBrain;
