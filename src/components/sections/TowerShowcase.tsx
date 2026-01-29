import { landingContent } from "@/data/landingContent";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export function TowerShowcase() {
  const { towerShowcase } = landingContent;

  return (
    <section className="py-16 md:py-24">
      <Container className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Башня BizLevel
            </p>
            <h2 className="text-2xl font-semibold text-text md:text-3xl">
              Структура прогресса без хаоса
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Визуально показываем механику: уровни, навыки, артефакты и движение к цели.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
          <Card className="p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Этаж 1
            </p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              {towerShowcase.levels.map((level) => (
                <div
                  key={level}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                    level.startsWith("5")
                      ? "bg-surface text-text"
                      : "bg-transparent"
                  }`}
                >
                  <span>{level}</span>
                  <span className="text-xs">○</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">{towerShowcase.footer}</p>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-semibold text-text">
              {towerShowcase.focusLevel.title}
            </p>
            <p className="mt-3 text-sm text-muted">
              {towerShowcase.focusLevel.description}
            </p>
            <p className="mt-4 text-sm text-muted">
              {towerShowcase.focusLevel.artifact}
            </p>
            <p className="mt-1 text-sm text-muted">
              {towerShowcase.focusLevel.duration}
            </p>
          </Card>

          <Card className="p-6">
            <p className="text-sm font-semibold text-text">5 навыков</p>
            <div className="mt-4 space-y-3">
              {towerShowcase.skillBars.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between text-xs font-medium text-muted">
                    <span>{skill.name}</span>
                    <span className="tabular-nums">{skill.value}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-black/5">
                    <div
                      className="h-1.5 rounded-full bg-accent"
                      style={{ width: `${skill.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Цель на 28 дней
            </p>
            <p className="mt-3 text-sm text-text">
              «+15 клиентов за 4 недели. Первое действие — 1 звонок сегодня».
            </p>
            <p className="mt-2 text-xs text-muted">Чекпоинты L1 / L4 / L7</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Журнал применений
            </p>
            <p className="mt-3 text-sm text-text">
              +1 день движения: записал действие и закрепил навык.
            </p>
            <p className="mt-2 text-xs text-muted">Ритм важнее рывков</p>
          </Card>
        </div>

        <div className="rounded-2xl border border-border bg-white px-6 py-4 text-sm text-muted shadow-(--shadow-card)">
          {towerShowcase.libraryNote}
        </div>
      </Container>
    </section>
  );
}
