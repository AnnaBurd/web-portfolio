import Image from "next/image";
import styles from "./Project.module.css";
import { LiveCardConfig } from "@/app/Model";
import LoopVideo from "./LoopVideo";

type Props = {
  card: LiveCardConfig;
  mockupAsset: string;
  alt: string;
  sizes: string;
};

const LiveCard: React.FC<Props> = ({ card, mockupAsset, alt, sizes }) => {
  if (card.layout === "overlay") {
    const [x, y, w, h] = card.screen;
    return (
      <span className={styles.phones}>
        <span
          className="relative block w-full"
          style={{ aspectRatio: card.ratio }}
        >
          <Image src={mockupAsset} alt={alt} sizes={sizes} quality={90} fill />
          <LoopVideo
            src={card.loop}
            poster={card.poster}
            className={styles.game}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${w}%`,
              height: `${h}%`,
              borderRadius: `${card.radius ?? 0}% / ${((card.radius ?? 0) * w * card.ratio) / h}%`,
            }}
          />
        </span>
      </span>
    );
  }

  // Allow for zoom when isolating one panel from a composite image.
  const detailSizes =
    card.layout === "property" ? "(min-width: 1024px) 85vw, 165vw" : sizes;

  return (
    <span role="img" aria-label={alt}>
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
    </span>
  );
};

export default LiveCard;
