import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import Container from '@/components/ui/Container';

export default function TermsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold sm:text-4xl mb-4">Terms of Service</h1>
            <p className="text-sm text-muted-foreground mb-8">Last Revised: [Insert Date]</p>

            <div className="prose prose-lg max-w-none space-y-8">
              <section>
                <p className="text-foreground leading-relaxed">
                  Terms of Service content will be added here.
                </p>
              </section>
            </div>
          </div>
        </Container>
      </div>
      <Footer />
    </main>
  );
}

