import { landingContent } from "@/data/landingContent";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export function HowItWorks() {
  const { howItWorks } = landingContent;

  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Как устроена система
          </p>
          <h2 className="text-3xl font-semibold text-text md:text-4xl">
            Цель → тема → уровень → результат
          </h2>
          <p className="text-base text-muted">
            Понятная логика без инфошума: короткие шаги, практические действия и
            инструмент на выходе.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-muted">
            {howItWorks.microLine}
          </div>
        </div>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {howItWorks.steps.map((step) => (
              <Card key={step.title} className="p-6">
                <p className="text-sm font-semibold text-accent">
                  {step.title}
                </p>
                <p className="mt-3 text-base text-muted">
                  {step.text}
                </p>
              </Card>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-muted">
            {howItWorks.microPoints.map((point) => (
              <span
                key={point}
                className="rounded-full border border-border bg-white px-4 py-2"
              >
                {point}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
