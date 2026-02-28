import Card from "@/components/Card";
import Container from "@/components/Container";

export default function Features() {
  const features = [
    {
      icon: "⚡",
      title: "Lightning Fast",
      description:
        "Optimized for speed with Next.js 15 and modern web technologies",
    },
    {
      icon: "📱",
      title: "Mobile First",
      description:
        "Designed mobile-first with responsive Tailwind CSS utilities",
    },
    {
      icon: "♿",
      title: "Accessible",
      description:
        "Built with semantic HTML5 ensuring accessibility for all users",
    },
    {
      icon: "🎨",
      title: "Beautiful Design",
      description: "Modern UI with Tailwind CSS and Flexbox layouts",
    },
    {
      icon: "🔒",
      title: "Secure",
      description: "Built with security best practices and modern standards",
    },
    {
      icon: "📊",
      title: "Scalable",
      description:
        "Architecture designed to scale with your application growth",
    },
  ];

  return (
    <main className="min-h-screen py-20 px-4">
      <Container as="main" className="flex flex-col gap-12">
        {/* Header */}
        <section className="text-center flex flex-col gap-4">
          <h1 className="section-title">Our Features</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Discover what makes our application the perfect choice for your
            needs
          </p>
        </section>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index}>
              <div className="text-4xl mb-2">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </main>
  );
}
