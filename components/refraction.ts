import { type RefObject, useEffect } from "react";

const EDGE = 14; // how far in from the edge the glass bends what is behind it
const BEND = 34; // how strongly, in pixels

/*
  Real glass bends light at its edge. This makes a picture of that bend for one element: red moves the page behind
  it sideways, blue moves it up and down, and the flat grey middle leaves it alone. The browser then draws the page
  through it. Only Chromium browsers can do this. Safari says it can and then draws nothing, so asking the browser
  isn't enough. Everywhere else, and on phones, the glass stays frosted, which .glass in globals.css does by itself.
*/
export function useRefraction(target: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = target.current;
    const chromium = "userAgentData" in navigator && CSS.supports("backdrop-filter", "url(#a) blur(1px)");
    if (!element || !chromium || !window.matchMedia("(hover: hover)").matches) return;

    const id = `bend-${Math.random().toString(36).slice(2)}`;
    const holder = document.createElement("div");
    holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    holder.setAttribute("aria-hidden", "true");
    document.body.append(holder);

    const draw = () => {
      const { offsetWidth: w, offsetHeight: h } = element;
      if (!w || !h) return;
      const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs>
        <linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>
        <linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient>
        <filter id="b"><feGaussianBlur stdDeviation="${EDGE / 2.4}"/></filter></defs>
        <rect width="${w}" height="${h}"/><rect width="${w}" height="${h}" fill="url(#x)"/>
        <rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/>
        <rect x="${EDGE / 2}" y="${EDGE / 2}" width="${w - EDGE}" height="${h - EDGE}" rx="${h / 2}" fill="#800080" filter="url(#b)"/></svg>`;
      holder.innerHTML = `<svg><filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feImage href="data:image/svg+xml,${encodeURIComponent(map)}" width="${w}" height="${h}" result="map"/>
        <feDisplacementMap in="SourceGraphic" in2="map" scale="${-BEND}" xChannelSelector="R" yChannelSelector="B"/></filter></svg>`;
      element.style.setProperty("--bend", `url(#${id})`);
    };
    const watch = new ResizeObserver(draw);
    watch.observe(element);
    return () => {
      watch.disconnect();
      holder.remove();
      element.style.removeProperty("--bend");
    };
  }, [target]);
}
