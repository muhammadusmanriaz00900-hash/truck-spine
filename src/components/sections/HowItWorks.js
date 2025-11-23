"use client";

import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Stepper, { Step } from '@/components/ui/Stepper';
import { UserPlus, Truck, Handshake, DollarSign } from 'lucide-react';

const steps = [
  {
    num: 1,
    title: 'Sign Up',
    desc: 'Create your account and tell us about your equipment and lanes.',
    Icon: UserPlus
  },
  {
    num: 2,
    title: 'Connect Your Truck',
    desc: 'We verify documents and set up your dispatcher and preferences.',
    Icon: Truck
  },
  {
    num: 3,
    title: 'We Find Loads',
    desc: 'Your dispatcher books profitable loads and handles negotiations.',
    Icon: Handshake
  },
  {
    num: 4,
    title: 'You Drive & Earn',
    desc: 'Focus on driving while we manage routes, check-ins, and paperwork.',
    Icon: DollarSign
  }
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How It Works</h2>
          <p className="mt-3 text-foreground">
            Approve every load. No long‑term contract. A simple process designed to maximize your earnings with minimal hassle.
          </p>
        </div>

        <div className="mt-12">
          <Stepper
            initialStep={1}
            onStepChange={() => {}}
            onFinalStepCompleted={() => {}}
            stepCircleContainerClassName=""
            stepContainerClassName=""
            contentClassName=""
            footerClassName=""
            nextButtonText="Continue"
            backButtonText="Back"
          >
            {steps.map(({ num, title, desc, Icon }) => (
              <Step key={num}>
                <Card
                  title={title}
                  description={desc}
                  icon={Icon}
                  className=""
                >
                  <ul className="mt-4 space-y-2 text-sm text-foreground">
                    {num === 1 && (
                      <>
                        <li>— 2 min signup, no credit card.</li>
                        <li>— Choose lanes, equipment, and preferences.</li>
                      </>
                    )}
                    {num === 2 && (
                      <>
                        <li>— Quick document verification.</li>
                        <li>— Dedicated dispatcher assigned.</li>
                      </>
                    )}
                    {num === 3 && (
                      <>
                        <li>— We negotiate, you approve every load.</li>
                        <li>— Route planning and check-ins handled.</li>
                      </>
                    )}
                    {num === 4 && (
                      <>
                        <li>— Drive, we manage paperwork and calls.</li>
                        <li>— Transparent pay and performance stats.</li>
                      </>
                    )}
                  </ul>
                </Card>
              </Step>
            ))}
          </Stepper>
        </div>
      </Container>
    </section>
  );
}


