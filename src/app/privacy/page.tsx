import { Container } from "@/components/ui/Container";

export default function PrivacyPage() {
  return (
    <main className="py-16">
      <Container className="space-y-6">
        <h1 className="text-3xl font-semibold text-text">
          Политика конфиденциальности
        </h1>
        <p className="text-sm text-muted">
          Этот документ будет дополнен перед публичным запуском. Здесь будет
          описано, какие данные мы собираем и как они используются.
        </p>
      </Container>
    </main>
  );
}
