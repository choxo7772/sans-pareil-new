import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { MapPin, Phone, Mail, Calendar } from "lucide-react"

export default function AboutPage() {
  const skills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Java",
    "C#",
    "PostgreSQL",
    "MongoDB",
    "AWS",
    "Docker",
    "Kubernetes",
  ]

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">About Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn more about Sans Pareil Software LLC and the expertise behind our solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <Card>
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-6">
                    <Image
                      src="/images/felipe-owner.jpg"
                      alt="Felipe Mejia Perez, Owner of Sans Pareil Software LLC"
                      width={150}
                      height={150}
                      className="rounded-2xl shadow-lg"
                    />
                  </div>
                  <CardTitle className="text-2xl">Felipe Mejia Perez</CardTitle>
                  <CardDescription className="text-lg">Founder & CEO</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Florida, United States</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>(517) 206 5820</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <span>info@sanspareilsoftware.com</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Founded 2023</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>Our Story</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Sans Pareil Software LLC was founded with a vision to deliver unparalleled software solutions that
                    drive business success. Based in Florida, we specialize in creating custom software applications
                    that solve real-world problems.
                  </p>
                  <p className="text-muted-foreground">
                    With years of experience in the software industry, our team combines technical expertise with
                    business acumen to deliver solutions that not only meet requirements but exceed expectations.
                  </p>
                  <p className="text-muted-foreground">
                    We believe in building long-term partnerships with our clients, providing ongoing support and
                    maintenance to ensure your software continues to serve your business effectively.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Technical Expertise</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p>
                    <strong>Legal Name:</strong> Sans Pareil Software LLC
                  </p>
                  <p>
                    <strong>Business Type:</strong> Limited Liability Company
                  </p>
                  <p>
                    <strong>State of Formation:</strong> Florida
                  </p>
                  <p>
                    <strong>Industry:</strong> Software Development & Consulting
                  </p>
                  <p>
                    <strong>Founded:</strong> 2023
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
