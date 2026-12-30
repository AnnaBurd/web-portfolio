import Image from "next/image";

import { LiveCardConfig, ScreensCard } from "@/app/Model";
import { imageSizes } from "@/app/screens";
import LoopVideo from "./LoopVideo";
import PhoneHand from "./PhoneHand";
import styles from "./LiveCard.module.css";

type Props = {
  card: LiveCardConfig;
  alt: string;
  sizes: string;
};

const Screens: React.FC<{ card: ScreensCard; sizes: string }> = ({
  card,
  sizes,
}) => {
  // Allow for zoom when isolating one panel from a composite image.
  const detailSizes =
    card.layout === "property" ? imageSizes("85vw", "165vw") : sizes;

  return (
    <>
      <span className={styles.detail}>
        <Image src={card.detail} alt="" sizes={detailSizes} quality={90} fill />
      </span>
      <span className={styles.screen}>
        <LoopVideo
          src={card.loop}
          poster={card.poster}
          className="block w-full"
        />
      </span>
    </>
  );
};

/** A project's picture on the home page, put together around a short demo. */
const LiveCard: React.FC<Props> = ({ card, alt, sizes }) => (
  <span
    role="img"
    aria-label={alt}
    className={styles.card}
    data-layout={card.layout}
  >
    {card.layout === "hand" ? (
      <PhoneHand card={card} />
    ) : (
      <Screens card={card} sizes={sizes} />
    )}
  </span>
);

export default LiveCard;
