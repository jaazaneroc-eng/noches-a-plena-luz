import "@testing-library/jest-dom/vitest";

Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => {},
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});

// jsdom no implementa la reproducción de audio: se sustituye por no-ops para que
// los reproductores del ensayo puedan montarse y desmontarse sin ruido.
Object.defineProperty(HTMLMediaElement.prototype, "play", {
  writable: true,
  configurable: true,
  value: () => Promise.resolve(),
});
Object.defineProperty(HTMLMediaElement.prototype, "pause", {
  writable: true,
  configurable: true,
  value: () => {},
});
