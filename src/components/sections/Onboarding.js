import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

export default function Onboarding() {
  return (
    <section id="onboarding" className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How to Start</h2>
          <p className="mt-3 text-foreground">Simple onboarding so you can start moving loads fast.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card title="1. Send Required Documents">
            <ul className="mt-2 space-y-2 text-sm text-foreground">
              <li>MC Authority</li>
              <li>W‑9</li>
              <li>Certificate of Insurance (COI)</li>
              <li>Notice of Assignment / Voided check</li>
            </ul>
          </Card>
          <Card title="2. Get Assigned & Start Receiving Loads">
            <p className="text-foreground">We assign your dedicated dispatcher and begin sending profitable loads that match your lanes and equipment. Fast and straightforward.</p>
          </Card>
        </div>
      </Container>
    </section>
  );
}



