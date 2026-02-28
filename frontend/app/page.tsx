export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container-fluid">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Welcome to My App
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl opacity-90">
              Built with Semantic HTML5, Tailwind CSS, and Responsive Design
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="btn-primary">Get Started</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="container-fluid">
          <h2 className="section-title">Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature Card 1 */}
            <article className="card p-6 flex flex-col gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Fast Performance
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Optimized for speed and performance on all devices.
              </p>
            </article>

            {/* Feature Card 2 */}
            <article className="card p-6 flex flex-col gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                📱
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Mobile Responsive
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Works perfectly on mobile, tablet, and desktop screens.
              </p>
            </article>

            {/* Feature Card 3 */}
            <article className="card p-6 flex flex-col gap-4">
              <div className="w-12 h-12 bg-amber-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                ♿
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Accessible
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Built with semantic HTML5 for better accessibility.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 px-4">
        <div className="container-fluid">
          <div className="bg-blue-600 text-white rounded-lg p-8 sm:p-12 text-center flex flex-col gap-6">
            <h2 className="text-3xl sm:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-lg opacity-90">Join thousands of users building amazing applications.</p>
            <button className="btn-primary self-center">Start Free Trial</button>
          </div>
        </div>
      </section>
    </main>
  );
}
