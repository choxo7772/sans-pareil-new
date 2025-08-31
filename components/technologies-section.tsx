import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function TechnologiesSection() {
  const technologies = {
    Frontend: {
      techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
      icon: "🎨",
      gradient: "from-blue-500 to-purple-600",
    },
    Backend: {
      techs: ["Node.js", "Python", "Java", "C#", ".NET"],
      icon: "⚙️",
      gradient: "from-green-500 to-teal-600",
    },
    Database: {
      techs: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
      icon: "🗄️",
      gradient: "from-orange-500 to-red-600",
    },
    "Cloud & DevOps": {
      techs: ["AWS", "Docker", "Kubernetes", "CI/CD"],
      icon: "☁️",
      gradient: "from-cyan-500 to-blue-600",
    },
    Mobile: {
      techs: ["React Native", "Flutter", "iOS", "Android"],
      icon: "📱",
      gradient: "from-pink-500 to-rose-600",
    },
    "AI & ML": {
      techs: ["TensorFlow", "PyTorch", "OpenAI", "Machine Learning"],
      icon: "🤖",
      gradient: "from-violet-500 to-purple-600",
    },
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Technologies We Master
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We stay current with the latest technologies to deliver cutting-edge solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(technologies).map(([category, { techs, icon, gradient }]) => (
            <Card
              key={category}
              className="group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${gradient}`} />
              <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-3">
                  <span className="text-2xl">{icon}</span>
                  <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent font-semibold`}>
                    {category}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-2 bg-gradient-to-r from-gray-100 to-gray-50 hover:from-gray-200 hover:to-gray-100 text-gray-700 rounded-lg text-sm font-medium border border-gray-200 hover:border-gray-300 transition-all duration-200 hover:shadow-sm cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
