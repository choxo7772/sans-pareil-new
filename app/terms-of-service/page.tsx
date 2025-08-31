import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold text-primary mb-8">Terms of Service</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-8">Last updated: 6/21/2025</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Acceptance of Terms</h2>
            <p className="text-foreground mb-4">
              By accessing and using the services provided by Sans Pareil Software LLC, you accept and agree to be bound
              by the terms and provision of this agreement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Services</h2>
            <p className="text-foreground mb-4">
              Sans Pareil Software LLC provides professional software development and consulting services. We reserve
              the right to modify or discontinue services at any time.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Intellectual Property</h2>
            <p className="text-foreground mb-4">
              All intellectual property rights in our services and materials remain with Sans Pareil Software LLC unless
              otherwise agreed in writing.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Limitation of Liability</h2>
            <p className="text-foreground mb-4">
              Sans Pareil Software LLC shall not be liable for any indirect, incidental, special, or consequential
              damages arising from the use of our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Contact Information</h2>
            <p className="text-foreground">
              For questions regarding these Terms of Service, please contact us at:
              <br />
              Email: info@sanspareilsoftware.com
              <br />
              Phone: (517) 206 5820
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
