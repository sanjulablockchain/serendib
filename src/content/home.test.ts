import { describe, expect, it } from "vitest";
import * as blog from "@/content/blog";
import * as home from "@/content/home";
import {
  doctorsSection,
  familyBrands,
  familyOfCare,
  heroSlides,
  whyCompare,
  whyCompareRows,
} from "@/content/home";
import * as ourDoctors from "@/content/our-doctors";
import * as ourPartners from "@/content/our-partners";
import { network } from "@/content/site";
import * as whoWeAre from "@/content/who-we-are";

const DASH_CODES = [0x2012, 0x2013, 0x2014, 0x2015, 0x2212];
const SPACED_HYPHEN = [" ", "-", " "].join("");

function hasDashPunctuation(text: string) {
  return (
    text.includes(SPACED_HYPHEN) || [...text].some((ch) => DASH_CODES.includes(ch.charCodeAt(0)))
  );
}

function stringsIn(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(stringsIn);
  if (value && typeof value === "object") return Object.values(value).flatMap(stringsIn);
  return [];
}

describe("network numbers", () => {
  it("holds the confirmed figures", () => {
    expect(network).toEqual({ clinics: 25, doctors: 95, laLocations: 11 });
  });
});

describe("why Serendib comparison", () => {
  it("has eight complete rows", () => {
    expect(whyCompareRows).toHaveLength(8);
    for (const row of whyCompareRows) {
      expect(row.label.trim()).not.toBe("");
      expect(row.typical.trim()).not.toBe("");
    }
  });

  it("names the clinic count from the shared numbers", () => {
    expect(whyCompareRows[0].label).toContain(String(network.clinics));
  });
});

describe("family of care band", () => {
  it("lists the four launched sister brands in order", () => {
    expect(familyBrands.map((brand) => brand.name)).toEqual([
      "Kids & Teens Medical Group",
      "Afterhours Pediatric Urgent Care",
      "St. Gianna Medical Group",
      "LAIPT",
    ]);
  });

  it("links only to secure live sites and leaves LAIPT unlinked", () => {
    for (const brand of familyBrands) {
      if (brand.href) expect(brand.href).toMatch(/^https:\/\//);
      expect(brand.logo).toMatch(/^\/images\//);
    }
    expect(familyBrands.find((brand) => brand.name === "LAIPT")?.href).toBeUndefined();
  });
});

describe("family hero slide", () => {
  const [slide] = heroSlides.slice(-1);

  it("is the seventh slide and shows every family brand logo", () => {
    expect(heroSlides).toHaveLength(7);
    expect(slide.numeral).toBe("VII");
    expect(slide.logos?.map((brand) => brand.name)).toEqual(
      familyBrands.map((brand) => brand.name),
    );
  });

  it("sends visitors to the family band", () => {
    expect(slide.ctas.map((cta) => cta.href)).toEqual(["#family"]);
  });
});

describe("doctor counts", () => {
  it("does not promise more doctors than the directory lists", () => {
    expect(doctorsSection.viewAll.label).not.toContain(String(network.doctors));
  });

  it("calls the listed people providers, since many are not physicians", () => {
    expect(ourDoctors.doctorsHero.description).toContain(
      `${ourDoctors.providers.length} of our providers are listed here`,
    );
  });
});

describe("site copy", () => {
  const copy = stringsIn([home, whoWeAre, ourPartners, ourDoctors, blog]);

  it.each([/only IPA/i, /IPA of its kind/i, /largest/i, /telehealth 24\/7/i, /30\+/, /24 clinics/, /15\+/])(
    "drops the stale claim %s",
    (pattern) => {
      expect(copy.filter((text) => pattern.test(text))).toEqual([]);
    },
  );

  it("uses no dash punctuation in the new sections", () => {
    const text = stringsIn([whyCompare, whyCompareRows, familyOfCare, familyBrands]);
    expect(text.filter(hasDashPunctuation)).toEqual([]);
  });
});
