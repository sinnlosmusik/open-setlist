import { abcTablature } from "./abc-tablature";

describe("abcTablature", () => {
  it("draws guitar tab for guitar and its spellings, from the capo", () => {
    expect(abcTablature("guitar")).toEqual({ instrument: "guitar" });
    expect(abcTablature("Guitare", 2)).toEqual({ instrument: "guitar", capo: 2 });
  });

  it("draws violin tab for violin and fiddle, without a capo", () => {
    expect(abcTablature("violin", 3)).toEqual({ instrument: "violin" });
    expect(abcTablature("fiddle")).toEqual({ instrument: "violin" });
  });

  it("draws nothing for other or missing instruments", () => {
    expect(abcTablature(undefined)).toBeNull();
    expect(abcTablature("sax")).toBeNull();
    expect(abcTablature("bass")).toBeNull();
  });
});
