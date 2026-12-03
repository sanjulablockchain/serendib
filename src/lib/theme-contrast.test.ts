import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const light = css.slice(css.indexOf(':root[data-theme="light"]'));

/** Reads a color token from the light theme block as [r, g, b, alpha]. */
function token(name: string): [number, number, number, number] {
  const match = light.match(new RegExp(`--color-${name}:\\s*([^;]+);`));
  if (!match) throw new Error(`missing light token ${name}`);
  const value = match[1].trim();
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).concat(1) as [
      number,
      number,
      number,
      number,
    ];
  }
  const [r, g, b, a = "1"] = value.replace(/rgba?\(|\)/g, "").split(",");
  return [Number(r), Number(g), Number(b), Number(a)];
}

/** Flattens a translucent surface onto the light page color. */
function onPage([r, g, b, a]: [number, number, number, number]) {
  const [pr, pg, pb] = token("page");
  return [r * a + pr * (1 - a), g * a + pg * (1 - a), b * a + pb * (1 - a)];
}

function luminance(rgb: number[]) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: number[], b: number[]) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("light theme gold text", () => {
  it.each(["panel-from", "panel-to", "row-from", "row-to"])(
    "meets WCAG AA (4.5:1) on %s",
    (surface) => {
      const gold = token("gold-bright").slice(0, 3);
      expect(contrast(gold, onPage(token(surface)))).toBeGreaterThanOrEqual(4.5);
    },
  );
});
