import Card from "@/components/Card";
import Container from "@/components/Container";

export default function About() {
  const team = [
    { name: "Alice Johnson", role: "Founder & CEO", image: "👩‍💼" },
    { name: "Bob Smith", role: "CTO", image: "👨‍💻" },
    { name: "Carol White", role: "Design Lead", image: "👩‍🎨" },
    { name: "David Brown", role: "Full Stack Developer", image: "👨‍💻" },
  ];

  return (
    <main className="min-h-screen py-20 px-4">
      <Container as="main" className="flex flex-col gap-16">
        {/* Hero Section */}
        <section className="flex flex-col gap-6">
          <h1 className="section-title">About Us</h1>
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="flex-1 flex flex-col gap-4">
              <p className="text-lg text-slate-600 dark:text-slate-400">
                We are a passionate team of developers and designers dedicated
                to creating exceptional web experiences. Our mission is to build
                tools that empower developers and delight users.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Founded in 2024, we&apos;ve grown from a small startup to a team
                of talented professionals committed to excellence and
                innovation.
              </p>
            </div>
            <div className="flex-1 text-6xl text-center">🚀</div>
          </div>
        </section>

        {/* Values Section */}
        <section className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <h3 className="font-bold text-lg">Innovation</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We constantly push boundaries and embrace new technologies.
              </p>
            </Card>
            <Card>
              <h3 className="font-bold text-lg">Quality</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Excellence is not just a goal, it&apos;s our commitment to you.
              </p>
            </Card>
            <Card>
              <h3 className="font-bold text-lg">Community</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We support and celebrate our community of users and developers.
              </p>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section className="flex flex-col gap-6">
          <h2 className="text-3xl font-bold">Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <div className="text-6xl">{member.image}</div>
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {member.role}
                </p>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
