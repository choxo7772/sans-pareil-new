import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

export default function PortfolioPage() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with payment processing, inventory management, and admin dashboard.",
      image: "/modern-ecommerce-interface.png",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      category: "Web Application",
    },
    {
      title: "Healthcare Management System",
      description: "HIPAA-compliant patient management system with appointment scheduling and medical records.",
      image: "/healthcare-management-dashboard.png",
      technologies: ["Next.js", "TypeScript", "MongoDB", "Socket.io"],
      category: "Enterprise Software",
    },
    {
      title: "Mobile Banking App",
      description: "Secure mobile banking application with biometric authentication and real-time transactions.",
      image: "/mobile-banking-app.png",
      technologies: ["React Native", "Firebase", "Plaid API", "Biometric Auth"],
      category: "Mobile Application",
    },
    {
      title: "Real Estate CRM",
      description: "Customer relationship management system for real estate agencies with lead tracking and analytics.",
      image: "/real-estate-crm-dashboard.png",
      technologies: ["Vue.js", "Laravel", "MySQL", "Chart.js"],
      category: "CRM System",
    },
    {
      title: "IoT Dashboard",
      description: "Real-time monitoring dashboard for IoT devices with data visualization and alerts.",
      image: "/iot-monitoring-dashboard-with-charts.png",
      technologies: ["Angular", "Python", "InfluxDB", "MQTT", "Docker"],
      category: "IoT Solution",
    },
    {
      title: "Learning Management System",
      description: "Educational platform with course management, video streaming, and progress tracking.",
      image: "/online-learning-platform.png",
      technologies: ["React", "Express.js", "MongoDB", "Video.js", "AWS S3"],
      category: "EdTech Platform",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary mb-6">Our Portfolio</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our successful projects and see how we've helped businesses transform their digital presence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Project
                    </Button>
                    <Button size="sm" variant="outline">
                      <Github className="h-4 w-4 mr-2" />
                      Source Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
