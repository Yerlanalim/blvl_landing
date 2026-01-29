"use client";

import { CoachesDemo } from "@/components/sections/CoachesDemo";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LevelExample } from "@/components/sections/LevelExample";
import { Manifest } from "@/components/sections/Manifest";
import { Methodology } from "@/components/sections/Methodology";
import { TowerShowcase } from "@/components/sections/TowerShowcase";
import { ArtifactsShowcase } from "@/components/sections/ArtifactsShowcase";
import { Container } from "@/components/ui/Container";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useScrollDepthEvents } from "@/hooks/useScrollDepthEvents";

export default function Home() {
  const progress = useScrollProgress();
  const reducedMotion = usePrefersReducedMotion();
  useScrollDepthEvents(progress);

  return (
    <div className="min-h-screen">
      <div className="sticky top-0 z-20 border-b border-border bg-surface/90 backdrop-blur">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3 text-sm font-semibold tracking-wide text-text">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-text text-xs font-semibold text-white">
              B
            </div>
            BizLevel
          </div>
          <div className="flex min-w-[220px] flex-1 flex-col gap-1">
            <ProgressBar value={progress} showLabel={!reducedMotion} />
            <span className="hidden text-[11px] text-muted md:block">
              Первый уровень страницы
            </span>
          </div>
          <a
            href="#download"
            className="rounded-full bg-text px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
          >
            Скачать
          </a>
        </Container>
      </div>
      <main className="space-y-6">
        <Reveal>
          <Hero />
        </Reveal>
        <Reveal delayMs={80}>
          <Manifest />
        </Reveal>
        <Reveal delayMs={120}>
          <HowItWorks />
        </Reveal>
        <Reveal delayMs={160}>
          <LevelExample />
        </Reveal>
        <Reveal delayMs={200}>
          <ArtifactsShowcase />
        </Reveal>
        <Reveal delayMs={240}>
          <TowerShowcase />
        </Reveal>
        <Reveal delayMs={280}>
          <CoachesDemo />
        </Reveal>
        <Reveal delayMs={320}>
          <Methodology />
        </Reveal>
        <Reveal delayMs={360}>
          <FinalCta />
        </Reveal>
      </main>
      <footer className="border-t border-border py-10">
        <Container className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <span>BizLevel © 2026</span>
          <div className="flex flex-wrap gap-4">
            <a href="https://instagram.com" className="hover:text-text">
              Instagram
            </a>
            <a href="https://t.me" className="hover:text-text">
              Telegram
            </a>
            <a href="https://youtube.com" className="hover:text-text">
              YouTube
            </a>
            <a href="/privacy" className="hover:text-text">
              Политика конфиденциальности
            </a>
            <a href="/terms" className="hover:text-text">
              Пользовательское соглашение
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
