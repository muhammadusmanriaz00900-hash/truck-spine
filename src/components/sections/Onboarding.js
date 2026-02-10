import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

export default function Onboarding() {
  const steps = [
    {
      number: '1',
      title: 'Send Required Documents',
      description: 'Share the essentials so we can onboard you quickly.',
      bullets: [
        'MC Authority',
        'W‑9',
        'Certificate of Insurance (COI)',
        'Notice of Assignment / Voided check'
      ]
    },
    {
      number: '2',
      title: 'Get Assigned & Start Receiving Loads',
      description:
        'We assign your dedicated dispatcher and begin sending profitable loads that match your lanes and equipment. Fast and straightforward.'
    }
  ];

  return (
    <section id="onboarding" className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How to Start</h2>
          <p className="mt-3 text-foreground">Simple onboarding so you can start moving loads fast.</p>
        </div>

        <div className="mt-10 mx-auto max-w-3xl">
          <ol className="relative ml-3 border-l border-border/60">
            {steps.map(step => (
              <li key={step.number} className="relative pl-8 pb-6 sm:pb-8 last:pb-0">
                <span className="absolute -left-[15px] top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-soft">
                  <span className="text-xs font-semibold text-foreground/90">{step.number}</span>
                </span>

                <Card
                  title={step.title}
                  description={step.description}
                  className="shadow-none hover:shadow-soft transition-shadow"
                >
                  {step.bullets && (
                    <ul className="mt-4 space-y-2 text-sm text-foreground/90">
                      {step.bullets.map(item => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}



