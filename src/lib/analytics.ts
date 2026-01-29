type EventPayload = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, payload: EventPayload = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const plausible = (window as Window & { plausible?: Function }).plausible;
  if (plausible) {
    plausible(name, { props: payload });
    return;
  }

  // Fallback: useful during early integration.
  if (process.env.NODE_ENV !== "production") {
    console.info(`[analytics] ${name}`, payload);
  }
}
