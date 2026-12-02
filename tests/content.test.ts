// Checks content/site.ts before every push (`pnpm check`).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  hero,
  phone,
  siteUrl,
  team,
  whatsappMessage,
  works,
  type Screen,
} from "../content/site.ts";

const publicDir = join(import.meta.dirname, "..", "public");
const siteFile = readFileSync(join(import.meta.dirname, "..", "content", "site.ts"), "utf8");

function imageSize(file: Buffer): { width: number; height: number } {
  if (file.subarray(1, 4).toString("ascii") === "PNG") {
    return { width: file.readUInt32BE(16), height: file.readUInt32BE(20) };
  }
  if (file[0] === 0xff && file[1] === 0xd8) {
    let offset = 2;
    while (offset < file.length) {
      const marker = file[offset + 1];
      const length = file.readUInt16BE(offset + 2);
      const isFrame = marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker);
      if (isFrame) return { width: file.readUInt16BE(offset + 7), height: file.readUInt16BE(offset + 5) };
      offset += 2 + length;
    }
  }
  throw new Error("not a PNG or JPEG file");
}

function checkScreen(screen: Screen) {
  const path = join(publicDir, screen.src);
  let file: Buffer;
  try {
    file = readFileSync(path);
  } catch {
    assert.fail(`${screen.src} is missing: put the file in public${screen.src}`);
  }
  const size = imageSize(file);
  assert.deepEqual(
    { width: screen.width, height: screen.height },
    size,
    `${screen.src}: width and height in content/site.ts must be the file's real size`,
  );
  assert.ok(screen.alt.trim().length > 0, `${screen.src} needs an alt text in French`);
}

test("the site shows no price (given in the meeting instead)", () => {
  const amount = /\d[\d']*\.-/; // our price notation (490.-); a client's figure in CHF is fine
  const found = siteFile.split("\n").filter((line) => !line.trimStart().startsWith("//") && amount.test(line));
  assert.deepEqual(found, [], "remove the amount: prices are given in the meeting, not on the site");
});

test("the phone number is in international format and the shown numbers match it", () => {
  assert.match(phone.e164, /^\+[1-9]\d{7,14}$/, "phone.e164 must look like +41786571694");
  const digits = phone.e164.slice(1);
  assert.equal(phone.international.replace(/\D/g, ""), digits, "phone.international must be the same number");
  assert.equal(`41${phone.local.replace(/\D/g, "").slice(1)}`, digits, "phone.local must be the same number");
  assert.ok(whatsappMessage.trim().length > 0, "whatsappMessage must not be empty");
});

test("the site address is https without a trailing slash", () => {
  assert.match(siteUrl, /^https:\/\/[^/]+$/);
});

test("every work screen exists in public/work/<slug>/ with its real size", () => {
  for (const work of works) {
    assert.match(work.slug, /^[a-z0-9-]+$/, `${work.name}: slug uses lowercase letters, digits and dashes`);
    assert.match(work.url, /^https:\/\//, `${work.name}: url must start with https://`);
    for (const screen of [work.main, ...work.side]) {
      assert.ok(screen.src.startsWith(`/work/${work.slug}/`), `${screen.src} must be in public/work/${work.slug}/`);
      checkScreen(screen);
    }
  }
});

test("hero screens and the portrait exist with their real size", () => {
  for (const screen of [...hero.screens, team.maker.portrait]) checkScreen(screen);
});
