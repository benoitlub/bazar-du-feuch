import { describe, it, expect } from "vitest";
import { projects } from "@/data/projects";

describe("catalogue des Esprits Auxiliaires", () => {
  it.each([
    ["chroniques-du-feuch", "B0HVQ38HNN"],
    ["la-grammaire-du-reel", "B0HVQ7Z5BB"],
    ["flute-et-re-flute", "B0HRVW1KS1"],
    ["carrement", "B0HWYRV9C6"],
  ])("expose le roman %s avec un lien Amazon unique", (id, asin) => {
    const matches = projects.filter(project => project.id === id);
    expect(matches).toHaveLength(1);
    expect(matches[0]).toMatchObject({
      category: "books",
      status: "available",
      url: "https://www.amazon.fr/dp/" + asin,
    });
    expect(projects.filter(project => project.url.includes(asin))).toHaveLength(1);
  });
});
