import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useHeaderScroll } from "./use-header-scroll";

afterEach(() => {
  cleanup();
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
});

function scrollTo(y: number) {
  act(() => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: y });
    window.dispatchEvent(new Event("scroll"));
  });
}

describe("Header scroll visibility", () => {
  it("keeps the header transparent at zero and shows its background as soon as scrolling starts", () => {
    const { result } = renderHook(useHeaderScroll);
    expect(result.current.scrolled).toBe(false);
    scrollTo(1);
    expect(result.current.scrolled).toBe(true);
    scrollTo(0);
    expect(result.current.scrolled).toBe(false);
  });

  it("shows the fixed CTA only after the primary CTA passes above the visible area and hides it on return", () => {
    const { result } = renderHook(useHeaderScroll);
    let bottom = 500;
    const anchor = document.createElement("a");
    anchor.getBoundingClientRect = () => ({
      x: 0, y: bottom - 60, top: bottom - 60, bottom,
      left: 0, right: 320, width: 320, height: 60,
      toJSON: () => ({}),
    });
    result.current.heroCtaRef.current = anchor;
    expect(result.current.heroCtaPassed).toBe(false);
    scrollTo(1);
    expect(result.current.heroCtaPassed).toBe(false);
    bottom = 81;
    scrollTo(419);
    expect(result.current.heroCtaPassed).toBe(false);
    bottom = 80;
    scrollTo(420);
    expect(result.current.heroCtaPassed).toBe(true);
    bottom = 500;
    scrollTo(0);
    expect(result.current.heroCtaPassed).toBe(false);
  });
});