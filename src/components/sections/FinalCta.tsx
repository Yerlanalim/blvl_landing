import { landingContent } from "@/data/landingContent";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { trackEvent } from "@/lib/analytics";

export function FinalCta() {
  const { finalCta, hero } = landingContent;

  return (
    <section className="py-16 md:py-24">
      <Container className="rounded-[28px] border border-border bg-white px-6 py-12 text-center shadow-(--shadow-soft) md:px-12">
        <div className="mx-auto max-w-2xl space-y-4">
          <h2 className="text-3xl font-semibold text-text md:text-4xl">
            {finalCta.title}
          </h2>
          <p className="text-base text-muted md:text-lg">
            {finalCta.subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={hero.cta.appStore}
              aria-label="App Store"
              onClick={() =>
                trackEvent("cta_store_click", {
                  store: "appstore",
                  placement: "final",
                })
              }
            >
              <Button>App Store</Button>
            </a>
            <a
              href={hero.cta.googlePlay}
              aria-label="Google Play"
              onClick={() =>
                trackEvent("cta_store_click", {
                  store: "googleplay",
                  placement: "final",
                })
              }
            >
              <Button variant="secondary">Google Play</Button>
            </a>
          </div>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Level complete
          </div>
          <div className="relative mt-4 inline-flex items-center justify-center text-5xl font-semibold text-success">
            <span className="absolute h-16 w-16 rounded-full bg-success/15 animate-ping motion-reduce:animate-none" />
            <span className="relative">100%</span>
          </div>
          <p className="text-sm font-medium text-muted">
            {finalCta.microCopy}
          </p>
        </div>
      </Container>
    </section>
  );
}
