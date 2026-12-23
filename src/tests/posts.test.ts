/**
 * @jest-environment node
 */

import fs from "fs";
import path from "path";

const postsDir = path.join(__dirname, "..", "posts");

const markdownFiles = fs
  .readdirSync(postsDir, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".md"));

describe("project posts", () => {
  test("are found", () => {
    expect(markdownFiles.length).toBeGreaterThan(0);
  });

  test.each(markdownFiles)("%s has no open [?] placeholders", (file) => {
    const text = fs.readFileSync(path.join(postsDir, file), "utf8");
    expect(text).not.toContain("[?]");
  });
});
