import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Shield, Lock, Eye, Server } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const securityFeatures = [
  {
    icon: Shield,
    title: "Data Protection",
    description:
      "We implement industry-standard encryption and security protocols to protect your sensitive information.",
  },
  {
    icon: Lock,
    title: "Secure Development",
    description:
      "Our development practices follow OWASP guidelines and security best practices throughout the software lifecycle.",
  },
  {
    icon: Eye,
    title: "Privacy First",
    description: "We prioritize your privacy and only collect necessary information required to provide our services.",
  },
  {
    icon: Server,
    title: "Infrastructure Security",
    description:
      "Our infrastructure is hosted on secure, compliant platforms with regular security updates and monitoring.",
  },
]

export default function SecurityPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary mb-4">Security</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            At Sans Pareil Software LLC, security is at the core of everything we do. We implement comprehensive
            security measures to protect your data and ensure the integrity of our services.
          </p>
          <p className="text-muted-foreground mt-4">Last updated: 6/21/2025</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {securityFeatures.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Security Measures</h2>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>End-to-end encryption for all data transmission</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Multi-factor authentication for administrative access</li>
              <li>Secure coding practices and code reviews</li>
              <li>Regular backup and disaster recovery procedures</li>
              <li>Compliance with industry standards and regulations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Incident Response</h2>
            <p className="text-foreground mb-4">
              In the unlikely event of a security incident, we have established procedures to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground">
              <li>Immediately contain and assess the incident</li>
              <li>Notify affected parties within 24 hours</li>
              <li>Implement corrective measures to prevent future occurrences</li>
              <li>Provide transparent communication throughout the process</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-primary mb-4">Report Security Issues</h2>
            <p className="text-foreground">
              If you discover a security vulnerability or have security concerns, please contact us immediately:
              <br />
              Email: info@sanspareilsoftware.com
              <br />
              Phone: (517) 206 5820
              <br />
              We take all security reports seriously and will respond promptly to address any issues.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
