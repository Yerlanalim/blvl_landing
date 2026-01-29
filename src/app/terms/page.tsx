import { Container } from "@/components/ui/Container";

export default function TermsPage() {
  return (
    <main className="py-16">
      <Container className="space-y-6">
        <h1 className="text-3xl font-semibold text-text">
          Пользовательское соглашение
        </h1>
        <p className="text-sm text-muted">
          Этот документ будет дополнен перед публичным запуском. Здесь будут
          описаны правила использования сервиса и приложения BizLevel.
        </p>
      </Container>
    </main>
  );
}
