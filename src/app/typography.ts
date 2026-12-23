const NBSP = String.fromCharCode(0x00a0);
// Word joiner: invisible, stops the browser from breaking a line after a hyphen
const WJ = String.fromCharCode(0x2060);

// Latin (with Vietnamese) and Cyrillic letters. No unicode classes or
// lookbehind here: this also runs in the browser, and Safari before 16.4
// fails on lookbehind.
const LETTER = "A-Za-zÀ-ỹ";

const range = /(\d) to (?=\d)/g;
const wordBefore = /(^|[\s("«])(viết|in|в|năm|более|hơn) (?=\d)/gi;
const russianYear = /(\d) (?=году)/g;
const wordAfter = new RegExp(
  `(^|[\\s("«])(\\d(?:[\\d.,+–]*[\\d+])?) (?=[${LETTER}])`,
  "g",
);
const hyphen = new RegExp(`([${LETTER}\\d][-–])(?=[${LETTER}\\d])`, "g");

// Keeps numbers with their words ("3000 знаков", "in 2023") and hyphenated
// words ("Shopify-приложения", "SHA-256") on one line. For visible text only,
// metadata should use the plain string.
export function keepTogether(text: string): string {
  return text
    .replace(range, `$1${NBSP}to${NBSP}`)
    .replace(wordBefore, `$1$2${NBSP}`)
    .replace(russianYear, `$1${NBSP}`)
    .replace(
      wordAfter,
      (
        match: string,
        before: string,
        number: string,
        offset: number,
        whole: string,
      ) => {
        const isYear = /^(19|20)\d\d$/.test(number);
        // "5 to 7" and "Tập viết 1" already have their word
        const preceding = whole.slice(0, offset + before.length);
        const isComplete =
          preceding.endsWith(`to${NBSP}`) || preceding.endsWith(`viết${NBSP}`);

        return isYear || isComplete ? match : `${before}${number}${NBSP}`;
      },
    )
    .replace(hyphen, `$1${WJ}`);
}
