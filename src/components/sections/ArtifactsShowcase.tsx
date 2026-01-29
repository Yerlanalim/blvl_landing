import Image from "next/image";
import { landingContent } from "@/data/landingContent";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import art1 from "../../../assets/art-1-1.png";
import art3 from "../../../assets/art-3-1.png";
import art5 from "../../../assets/art-5-1.png";

const artifactImages = [art1, art3, art5];

export function ArtifactsShowcase() {
  const { artifacts } = landingContent;

  return (
    <section className="py-16 md:py-24">
      <Container className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Артефакты
            </p>
            <h2 className="text-2xl font-semibold text-text md:text-3xl">
              Полка инструментов для внедрения
            </h2>
          </div>
          <span className="text-sm text-muted">
            Шаблоны, чек‑листы и готовые практики
          </span>
        </div>
        <div className="rounded-[28px] border border-border bg-linear-to-b from-white to-[#f6f7fb] p-6 shadow-(--shadow-soft)">
          <div className="grid gap-6 md:grid-cols-3">
          {artifacts.map((artifact, index) => (
            <Card key={artifact.title} className="overflow-hidden bg-white">
              <div className="aspect-[3/4] bg-surface">
                <Image
                  src={artifactImages[index]}
                  alt={artifact.subtitle}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-1 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {artifact.title}
                </p>
                <p className="text-sm font-semibold text-text">
                  {artifact.subtitle}
                </p>
              </div>
            </Card>
          ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
