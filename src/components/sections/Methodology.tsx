import { landingContent } from "@/data/landingContent";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export function Methodology() {
  const { methodology } = landingContent;

  return (
    <section className="py-16 md:py-24">
      <Container className="space-y-8">
        <div className="grid gap-4 md:grid-cols-2">
          {methodology.cards.map((card) => (
            <Card key={card.title} className="p-6">
              <h3 className="text-lg font-semibold text-text">
                {card.title}
              </h3>
              <p className="mt-3 text-sm text-muted">
                {card.text}
              </p>
            </Card>
          ))}
        </div>
        <div className="space-y-2 text-sm text-muted">
          <p>{methodology.footer}</p>
          <p className="font-medium text-text">
            {methodology.footerNote}
          </p>
        </div>
      </Container>
    </section>
  );
}
