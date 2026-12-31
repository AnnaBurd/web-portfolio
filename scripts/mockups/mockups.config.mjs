/**
 * One entry per mockup image. See README.md in this folder for the options.
 */
const work = "public/images/work";

// The owners don't want contact details public, so v1's number is replaced
const hidePhoneNumber = [[/\+?84[\s()\d-]{8,}/g, "+84(00)000-0000"]];

export default {
  // The picture in the main README, one language per screen
  readme: {
    url: "https://annaburd.me/",
    layout: "all",
    out: "preview/mockup.webp",
    paths: {
      monitor: "/en/work/translator-app",
      laptop: "/ru",
      tablet: "/vi/work/vo-o-ly",
      phone: "/en/work/sunny-clock",
    },
  },
  "vietland-v1": {
    url: "https://v1.viet-land.vn/",
    layout: "all",
    out: `${work}/real-estate-app/responsive-mockup-v1.webp`,
    replaceText: hidePhoneNumber,
    // The page leaves an empty strip for the scrollbar on the right
    cropRight: { monitor: 17, laptop: 17 },
  },
  "vietland-v2": {
    url: "https://viet-land.vn/",
    layout: "all",
    out: `${work}/real-estate-app/responsive-mockup-v2.webp`,
  },
  "vo-o-ly-word": {
    url: "https://tapviet.annaburd.me/",
    layout: "phones",
    out: `${work}/vo-o-ly/word-phones.webp`,
    // The app opens in Vietnamese, the other screenshots are in English
    storage: { "viet-oly.lang": "en" },
    paths: {
      phone1: `/word/?w=${encodeURIComponent("mèo")}`,
      phone2: `/word/?w=${encodeURIComponent("trăng")}`,
      phone3: `/word/?w=${encodeURIComponent("bướm")}`,
    },
  },
};
