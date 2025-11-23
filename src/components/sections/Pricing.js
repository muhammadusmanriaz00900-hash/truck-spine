"use client";
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const plans = [
  {
    id: 'box-hotshot',
    name: 'Box Truck / Hotshot',
    priceText: '7% per load or $250/week',
    features: ['You pay only when you earn']
  },
  {
    id: 'semi',
    name: 'Semi (Dry Van / Reefer…)',
    priceText: '5% per load',
    features: ['High volume, small percentage']
  }
];

function Check() {
  return (
    <svg className="h-5 w-5 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function PlanCard({ plan }) {
  const hasNumericPrice = typeof plan?.monthly === 'number' || typeof plan?.yearly === 'number';
  const price = plan?.monthly;
  const per = '/month';
  const isPro = plan.id === 'pro';

  return (
    <div className={`card-base relative p-6 sm:p-8 ${isPro ? 'bg-gradient-to-br from-brand-blue/10 via-brand-slate/10 to-primary/10' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-semibold">{plan.name}</h3>
          {plan.popular && <Badge variant="info" className="uppercase tracking-wide">POPULAR</Badge>}
        </div>
      </div>

      <p className="mt-6 text-2xl sm:text-3xl font-semibold text-foreground">
        {hasNumericPrice ? (
          <>
            Landing pages are <span className="text-foreground">${price}</span> {per}
          </>
        ) : (
          <span className="text-foreground">{plan.priceText}</span>
        )}
      </p>

      <ul className="mt-6 space-y-3 text-foreground">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-3">
            <Check />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button size="lg" variant={isPro ? 'secondary' : 'primary'} className="w-full">
          Subscribe
        </Button>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-16 sm:py-24">
      <Container>
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Pricing</h2>
          <p className="mt-3 text-foreground">Simple pricing that scales with you.</p>
        </div>

        <div className="relative z-10 mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <p className="relative z-10 mx-auto mt-4 max-w-3xl text-center text-sm text-foreground">
          No setup fees. Cancel anytime.
        </p>
      </Container>
    </section>
  );
}
