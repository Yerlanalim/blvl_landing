import { landingContent } from "@/data/landingContent";
import { Container } from "@/components/ui/Container";

export function Manifest() {
  const { manifest } = landingContent;
  const highlight = manifest.highlight.toLowerCase();

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="max-w-3xl space-y-4 text-3xl font-semibold leading-tight text-text md:text-4xl">
          {manifest.lines.map((line) => {
            const parts = line.split(new RegExp(`(${highlight})`, "i"));
            return (
              <p key={line}>
                {parts.map((part, index) =>
                  part.toLowerCase() === highlight ? (
                    <span
                      key={`${part}-${index}`}
                      className="text-accent"
                    >
                      {part}
                    </span>
                  ) : (
                    <span key={`${part}-${index}`}>{part}</span>
                  ),
                )}
              </p>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
