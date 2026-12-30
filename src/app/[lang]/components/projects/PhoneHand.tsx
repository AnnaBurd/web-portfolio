import Image from "next/image";

import { HandCard } from "@/app/Model";
import { imageSizes } from "@/app/screens";
import LoopVideo from "./LoopVideo";
import styles from "./PhoneHand.module.css";

const partSizes = `(min-width: 1536px) 180px, ${imageSizes("15vw", "30vw")}`;

/** Three phones held like a hand of cards, with a character in front of them. */
const PhoneHand: React.FC<{ card: HandCard }> = ({ card }) => (
  <span className={styles.hand}>
    {[card.left, card.right].map((src) => (
      <span key={src} className={styles.phone}>
        <Image src={src} alt="" sizes={partSizes} quality={90} fill />
      </span>
    ))}
    <span className={styles.phone}>
      <LoopVideo
        src={card.loop}
        poster={card.poster}
        className="block h-full w-full object-cover"
      />
    </span>
    <span className={styles.buddy}>
      <Image src={card.buddy} alt="" sizes={partSizes} quality={90} fill />
    </span>
  </span>
);

export default PhoneHand;
