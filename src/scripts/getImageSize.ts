import path from "path";
import sharp from "sharp";

/** Width and height of an image from the public folder. */
export const getImageSize = async (src: string) => {
  const { width, height } = await sharp(
    path.join(process.cwd(), "public", src),
  ).metadata();
  return { width, height };
};
