import type { MetricType } from "web-vitals";

// Pass a handler (e.g. console.log) to measure Core Web Vitals; without one this does nothing.
export default function reportWebVitals(
  onReport?: (metric: MetricType) => void,
): void {
  if (!onReport) return;

  void import("web-vitals").then(({ onCLS, onFCP, onINP, onLCP, onTTFB }) => {
    onCLS(onReport);
    onFCP(onReport);
    onINP(onReport);
    onLCP(onReport);
    onTTFB(onReport);
  });
}
