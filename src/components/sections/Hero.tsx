import Image from "next/image";
import { landingContent } from "@/data/landingContent";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { VideoFrame } from "@/components/ui/VideoFrame";
import { trackEvent } from "@/lib/analytics";
import qrPlaceholder from "../../../assets/image.png";

export function Hero() {
  const { hero } = landingContent;

  return (
    <section className="pt-10 md:pt-16 bg-linear-to-b from-white via-[#f7f7f8] to-transparent">
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <span className="rounded-full border border-border bg-white px-3 py-1">
              10–15 минут в день
            </span>
            <span className="rounded-full border border-border bg-white px-3 py-1">
              Без инфошума
            </span>
          </div>
          <div className="space-y-2 text-4xl font-semibold leading-tight tracking-tight text-text md:text-5xl">
            {hero.titleLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <p className="max-w-xl text-sm font-medium text-text/80">
            Приложение для предпринимателей, которые строят бизнес системно.
          </p>
          <p className="max-w-xl text-base leading-7 text-muted md:text-lg">
            {hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={hero.cta.appStore}
              aria-label="App Store"
              onClick={() =>
                trackEvent("cta_store_click", {
                  store: "appstore",
                  placement: "hero",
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
                  placement: "hero",
                })
              }
            >
              <Button variant="secondary">Google Play</Button>
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-xs text-muted shadow-(--shadow-card)">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-surface">
                <Image
                  src={qrPlaceholder}
                  alt="QR-код"
                  width={48}
                  height={48}
                />
              </div>
              <span>Сканируй, чтобы открыть в телефоне</span>
            </div>
          </div>
          <p className="text-sm font-medium text-muted">
            {hero.note}
          </p>
        </div>
        <VideoFrame
          id="download"
          className="aspect-9/16"
          poster={hero.videoPoster}
          src={hero.videoUrl}
        />
      </Container>
    </section>
  );
}
