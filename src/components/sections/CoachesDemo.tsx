import { demoScenarios, landingContent } from "@/data/landingContent";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { useTypingDemo } from "@/hooks/useTypingDemo";
import { trackEvent } from "@/lib/analytics";

export function CoachesDemo() {
  const { coaches } = landingContent;
  const { activeScenario, messages, isTyping, selectOption, changeScenario } =
    useTypingDemo(demoScenarios);

  if (!activeScenario) {
    return null;
  }

  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div className="flex gap-4">
            {coaches.map((coach) => (
              <button
                key={coach.id}
                onClick={() => changeScenario(coach.id)}
                className="flex flex-1 items-center gap-3 rounded-2xl border border-border bg-white p-4 text-left shadow-(--shadow-card) transition hover:border-accent"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-accent to-premium text-sm font-semibold text-white">
                  {coach.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-text">
                    {coach.name}
                  </p>
                  <p className="text-xs text-muted">{coach.role}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="text-sm text-muted">
            Это демо. В приложении — полноценный диалог и персональные подсказки.
          </p>
        </div>
        <Card className="flex min-h-[360px] flex-col gap-4 p-6">
          <div className="flex-1 space-y-3 overflow-hidden" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  message.role === "assistant"
                    ? "bg-surface text-text"
                    : "ml-auto bg-accent text-white"
                }`}
              >
                {message.text}
              </div>
            ))}
            {isTyping ? (
              <div className="max-w-[60%] rounded-2xl bg-surface px-4 py-3 text-xs text-muted">
                {activeScenario.coach} печатает…
              </div>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {activeScenario.options.map((option) => (
              <Chip
                key={option.id}
                onClick={() => {
                  selectOption(option);
                  trackEvent("demo_chat_interaction", {
                    coach: activeScenario.coach.toLowerCase(),
                    choice: option.id,
                  });
                }}
                disabled={isTyping}
              >
                {option.label}
              </Chip>
            ))}
          </div>
        </Card>
        <div className="grid gap-3 text-sm text-muted">
          <div className="rounded-2xl border border-border bg-white px-4 py-3 shadow-(--shadow-card)">
            Лео — стратегия уровней. Макс — фокус цели. Рэй — валидация идей.
          </div>
        </div>
      </Container>
    </section>
  );
}
