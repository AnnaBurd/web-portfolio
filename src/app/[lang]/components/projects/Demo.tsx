import Image from "next/image";

import { DemoFiles } from "@/app/Model";
import { getImageSize } from "@/scripts/getImageSize";
import LoopVideo from "./LoopVideo";

type Props = {
  demo: DemoFiles;
  sizes: string;
};

/**
 * A still with the demo on top. The video is see-through until it plays, and
 * unlike its poster attribute an image is lazy and comes in the right size.
 */
const Demo: React.FC<Props> = async ({ demo, sizes }) => (
  <>
    <Image
      src={demo.poster}
      alt=""
      {...await getImageSize(demo.poster)}
      sizes={sizes}
      className="block h-full w-full object-cover"
    />
    <LoopVideo
      src={demo.loop}
      className="absolute inset-0 h-full w-full object-cover"
    />
  </>
);

export default Demo;
