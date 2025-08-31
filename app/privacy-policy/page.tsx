import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl font-bold text-primary mb-8">Privacy Policy</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground mb-8">Last updated: 6/21/2025</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Information We Collect</h2>
            <p className="text-foreground mb-4">
              Sans Pareil Software LLC ("we," "our," or "us") collects information you provide directly to us, such as
              when you contact us for services, request information, or communicate with us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">How We Use Your Information</h2>
            <p className="text-foreground mb-4">
              We use the information we collect to provide, maintain, and improve our services, communicate with you,
              and comply with legal obligations.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Information Sharing</h2>
            <p className="text-foreground mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your
              consent, except as described in this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Contact Us</h2>
            <p className="text-foreground">
              If you have any questions about this Privacy Policy, please contact us at:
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
