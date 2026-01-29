import Image from "next/image";
import { landingContent } from "@/data/landingContent";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export function LevelExample() {
  const { levelExample } = landingContent;

  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="grid gap-4">
          <div className="overflow-hidden rounded-[24px] border border-border bg-white shadow-(--shadow-soft)">
            <Image
              src="/images/ui-screen-main.svg"
              alt="Пример интерфейса уровня"
              width={960}
              height={720}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["/images/ui-screen-1.svg", "/images/ui-screen-2.svg", "/images/ui-screen-3.svg"].map(
              (src) => (
                <div
                  key={src}
                  className="overflow-hidden rounded-[18px] border border-border bg-white shadow-(--shadow-card)"
                >
                  <Image
                    src={src}
                    alt="Фрагмент интерфейса"
                    width={320}
                    height={240}
                    className="h-full w-full object-cover"
                  />
                </div>
              ),
            )}
          </div>
        </div>
        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-sm font-semibold text-muted">
              {levelExample.title}
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-text">
              {levelExample.duration}
            </h3>
            <p className="mt-2 text-sm text-muted">
              {levelExample.skill}
            </p>
            <p className="mt-1 text-sm text-muted">
              {levelExample.artifact}
            </p>
          </Card>
          <div className="space-y-3">
            {levelExample.skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex items-center justify-between text-sm font-medium text-muted">
                  <span>{skill.name}</span>
                  <span className="tabular-nums">{skill.value}%</span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-black/5">
                  <div
                    className="h-2 rounded-full"
                    style={{
                      width: `${skill.value}%`,
                      backgroundColor: skill.accent
                        ? "var(--color-premium)"
                        : "var(--color-accent)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-muted">
            {levelExample.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
