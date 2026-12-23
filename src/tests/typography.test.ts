import { keepTogether } from "../app/typography";

// Show the invisible characters: "_" is a non-breaking space, "|" a word joiner
const show = (text: string) =>
  keepTogether(text).replace(/ /g, "_").replace(/⁠/g, "|");

describe("keepTogether", () => {
  it.each([
    ["в тексте более 3000 знаков.", "в тексте более_3000_знаков."],
    ["a list of 3,000+ words, and", "a list of 3,000+_words, and"],
    ["dài hơn 3.000 chữ", "dài hơn_3.000_chữ"],
    ["aged 5 to 7 to read", "aged 5_to_7 to read"],
    ["детей 5–7 лет", "детей 5–|7_лет"],
    ["Built in 2023 with Astro", "Built in_2023 with Astro"],
    ["в 2026 году пересобран", "в_2026_году пересобран"],
    ["Tập viết 1 workbook", "Tập viết_1 workbook"],
    ["from SHA-256 and mining", "from SHA-|256 and mining"],
    ["a 24-chapter course", "a 24-|chapter course"],
    ["Shopify-приложения", "Shopify-|приложения"],
    ["end-to-end tests", "end-|to-|end tests"],
    ["rebuilt in 2026. The rest", "rebuilt in_2026. The rest"],
  ])("%s", (input, expected) => {
    expect(show(input)).toBe(expected);
  });
});
