import { webUrl } from "./links";

describe("webUrl", () => {
  it("keeps http and https addresses", () => {
    expect(webUrl(" https://www.youtube.com/watch?v=abc ")).toBe(
      "https://www.youtube.com/watch?v=abc",
    );
    expect(webUrl("http://youtu.be/abc")).toBe("http://youtu.be/abc");
  });

  it("reads an address without scheme as https", () => {
    expect(webUrl("youtu.be/abc")).toBe("https://youtu.be/abc");
  });

  it("rejects empty text and other schemes", () => {
    expect(webUrl(undefined)).toBeNull();
    expect(webUrl("  ")).toBeNull();
    expect(webUrl("javascript:alert(1)")).toBeNull();
    expect(webUrl("data:text/html,x")).toBeNull();
  });
});
