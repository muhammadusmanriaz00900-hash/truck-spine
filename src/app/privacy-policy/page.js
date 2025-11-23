import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import Container from '@/components/ui/Container';

// Update this date when the privacy policy is revised
const LAST_REVISED_DATE = new Date('2025-11-23');

function formatLastRevisedDate(date) {
  const month = date.toLocaleDateString('en-US', { month: 'long' });
  const year = date.toLocaleDateString('en-US', { year: 'numeric' });
  return `${month}, ${year}`;
}

export default function PrivacyPolicyPage() {
  const lastRevised = formatLastRevisedDate(LAST_REVISED_DATE);
  
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-12 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h1 className="text-3xl font-bold sm:text-4xl mb-4">Privacy Policy</h1>
            <p className="text-sm text-muted-foreground mb-8">Last Revised: {lastRevised}</p>

            <div className="prose prose-lg max-w-none space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Introduction</h2>
                <p className="text-foreground leading-relaxed">
                  Truck Spine ("we," "our," or "us") is committed to protecting the confidentiality and security of the
                  personal and business information you provide when using our dispatch services, visiting our
                  website, or communicating with us. By engaging with our platform, you consent to the collection,
                  use, and handling of your information as described in this statement.
                </p>
              </section>

              {/* Information We Collect */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Information We Collect</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  We gather information necessary to provide and improve our services. This includes personal
                  and business details such as your name, email, phone number, company name, MC/DOT
                  number, ZIP code, dispatch documents, and payment-related information handled through
                  trusted providers. We also collect digital interaction data automatically, including device type,
                  browser, IP address, pages visited, time on site, and form activity. Communication records,
                  including emails, calls, SMS/MMS messages, and chat submissions, along with your consent
                  and authorization for notifications, are also retained.
                </p>
              </section>

              {/* How We Use Your Information */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">How We Use Your Information</h2>
                <p className="text-foreground leading-relaxed">
                  Your information is used to facilitate dispatch operations, verify carrier details, provide updates,
                  manage accounts and payments, enhance platform performance, prevent misuse or fraud, and
                  comply with legal or regulatory requirements. With your consent, we may also provide optional
                  service updates or promotional communications.
                </p>
              </section>

              {/* Information Sharing */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Information Sharing</h2>
                <p className="text-foreground leading-relaxed">
                  Truck Spine does not sell, rent, or trade your data. We share information only with trusted third
                  parties to support dispatch operations, such as brokers, load boards, insurance providers, and
                  essential service providers like IT vendors and payment processors. All third parties are bound
                  by confidentiality agreements. Data may also be disclosed to comply with legal obligations or to
                  protect rights, safety, or compliance. Mobile numbers and SMS/MMS consent information are
                  never shared for third-party marketing purposes.
                </p>
              </section>

              {/* SMS/MMS & 10DLC Messaging Compliance */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">SMS/MMS & 10DLC Messaging Compliance</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  Truck Spine strictly follows industry standards and 10DLC requirements for text messaging. We
                  ensure that all communications are fully compliant and transparent, including:
                </p>
                <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
                  <li>Clear disclosure on web forms regarding message frequency, possible data charges, and opt-out instructions.</li>
                  <li>Collection of consent through checkboxes on web forms, verbal authorization during calls, or user-initiated inbound messages.</li>
                  <li>Users can reply <span className="font-bold">STOP</span> to discontinue messages or <span className="font-bold">HELP</span> for support.</li>
                  <li>Opt-in confirmation is required for newly added numbers, and every message includes the required opt-out notice.</li>
                </ul>
              </section>

              {/* Cookies & Tracking Technologies */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Cookies & Tracking Technologies</h2>
                <p className="text-foreground leading-relaxed">
                  We use cookies and analytics tools to maintain site functionality, remember user preferences,
                  analyze traffic patterns, and improve marketing accuracy. Users may disable cookies via their
                  browser settings.
                </p>
              </section>

              {/* Data Security */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Data Security</h2>
                <p className="text-foreground leading-relaxed">
                  Your information is protected with multiple security measures, including encryption, secure
                  server infrastructure, controlled internal access, and continuous monitoring. While we follow
                  industry best practices, no system is completely risk-free.
                </p>
              </section>

              {/* Your Privacy Rights */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Your Privacy Rights</h2>
                <p className="text-foreground leading-relaxed">
                  Depending on your jurisdiction, you may request access to your information, correction of
                  inaccuracies, deletion where permissible, limitation of processing, or withdrawal of marketing
                  consent.
                </p>
              </section>

              {/* Data Retention */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Data Retention</h2>
                <p className="text-foreground leading-relaxed">
                  We retain information only as long as necessary to deliver services, meet legal obligations,
                  resolve disputes, or enforce agreements. Some operational documents may be stored for up to
                  seven years to comply with regulations.
                </p>
              </section>

              {/* External Links */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">External Links</h2>
                <p className="text-foreground leading-relaxed">
                  Our website may contain links to third-party platforms. Truck Spine is not responsible for the
                  privacy practices of external websites.
                </p>
              </section>

              {/* Policy Updates */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Policy Updates</h2>
                <p className="text-foreground leading-relaxed">
                  This statement may be updated periodically. All changes will be reflected with a new "Last
                  Revised" date.
                </p>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl font-semibold mb-4 text-foreground">Contact Information</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  For privacy-related inquiries, please contact:
                </p>
                <div className="space-y-2 text-foreground">
                  <p><strong>Phone:</strong> (954) 386-4005</p>
                  <p><strong>Email:</strong> info@truckspine.com</p>
                  <p><strong>Address:</strong> 7901 4th St N # 30033, St. Petersburg, FL 33702</p>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </div>
      <Footer />
    </main>
  );
}

