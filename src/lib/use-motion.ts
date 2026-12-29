import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  const observer = new MutationObserver(onChange);
  media.addEventListener("change", onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-motion"] });
  return () => {
    media.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

/**
 * False when the visitor's device asks for less movement, or when they have
 * used the site's "Pause animations" button.
 */
export function useMotion() {
  return useSyncExternalStore(
    subscribe,
    () =>
      !window.matchMedia(query).matches &&
      document.documentElement.dataset.motion !== "off",
    () => false,
  );
}
