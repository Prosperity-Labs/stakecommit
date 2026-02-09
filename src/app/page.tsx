import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-2xl font-black tracking-tighter">STAKECOMMIT</span>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm font-bold uppercase tracking-wide hover:underline">
              Dashboard
            </Link>
            <Link href="/stake" className="brutal-btn">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          {/* Tagline */}
          <h1 className="text-6xl md:text-7xl font-black uppercase tracking-tight leading-none">
            Stake on
            <br />
            Your Learning
          </h1>

          {/* Value Prop */}
          <p className="text-xl max-w-2xl mx-auto text-[var(--muted-foreground)]">
            Put skin in the game. AI verifies your progress.
            Pass → get your stake back + bonus. Fail → your stake helps others succeed.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/stake" className="brutal-btn text-lg px-10 py-5">
              Make a Commitment
            </Link>
            <Link href="/submit" className="brutal-btn-outline brutal-btn text-lg px-10 py-5">
              Try AI Evaluation
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 text-center">
          <div className="brutal-card p-6">
            <div className="text-4xl font-black">$400B</div>
            <div className="text-sm uppercase tracking-wide text-[var(--muted-foreground)]">Education Market</div>
          </div>
          <div className="brutal-card p-6">
            <div className="text-4xl font-black">97%</div>
            <div className="text-sm uppercase tracking-wide text-[var(--muted-foreground)]">Never Finish</div>
          </div>
          <div className="brutal-card p-6">
            <div className="text-4xl font-black">75%</div>
            <div className="text-sm uppercase tracking-wide text-[var(--muted-foreground)]">Pass Rate Needed</div>
          </div>
        </div>

        {/* How It Works */}
        <section id="how-it-works" className="mt-24">
          <h2 className="text-4xl font-black uppercase text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Commit", description: "Pick what you want to learn" },
              { step: "2", title: "Stake", description: "Put ETH on the line" },
              { step: "3", title: "Submit", description: "Weekly proof of learning" },
              { step: "4", title: "Earn", description: "Pass → stake + bonus back" },
            ].map((item) => (
              <div key={item.step} className="brutal-card p-6 text-center">
                <div className="text-sm font-bold text-[var(--muted-foreground)] mb-2">
                  STEP {item.step}
                </div>
                <h3 className="text-2xl font-black uppercase mb-2">{item.title}</h3>
                <p className="text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Dimensions */}
        <section className="mt-24">
          <h2 className="text-4xl font-black uppercase text-center mb-4">
            AI Evaluation
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-[var(--muted-foreground)]">
            Claude AI evaluates your proofs across 4 dimensions. No faking allowed.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { title: "Authenticity", description: "Your own words or AI slop?" },
              { title: "Depth", description: "Surface facts or real understanding?" },
              { title: "Application", description: "Just reading or actually building?" },
              { title: "Progress", description: "Growing week over week?" },
            ].map((dim) => (
              <div key={dim.title} className="brutal-card p-6">
                <h3 className="text-xl font-black uppercase mb-2">{dim.title}</h3>
                <p className="text-[var(--muted-foreground)]">{dim.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mutual Aid Section */}
        <section className="mt-24 brutal-card-inverted p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="text-6xl">🤝</div>
            <div>
              <h3 className="text-2xl font-black uppercase mb-2">
                Cooperative, Not Competitive
              </h3>
              <p className="opacity-80 mb-4">
                When someone fails, their stake goes to the monthly pool.
                When you succeed, you get your stake back PLUS a share of the pool.
                Everyone's success helps everyone.
              </p>
              <Link href="/dashboard" className="font-bold underline hover:no-underline">
                View Pool Stats →
              </Link>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mt-24 text-center">
          <h2 className="text-2xl font-black uppercase mb-6">Built With</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {["Claude AI", "Opik", "Next.js", "Foundry", "Base", "Wagmi"].map((tech) => (
              <span key={tech} className="brutal-badge">{tech}</span>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="mt-24 text-center pb-20">
          <h2 className="text-4xl font-black uppercase mb-4">Ready?</h2>
          <p className="text-[var(--muted-foreground)] mb-8 max-w-md mx-auto">
            No more abandoned courses. Put money where your mind is.
          </p>
          <Link href="/stake" className="brutal-btn text-xl px-12 py-6">
            Start Your Journey
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm font-mono text-[var(--muted-foreground)]">
              StakeCommit - Anthropic/Opik Hackathon 2026
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/dashboard" className="hover:underline">Dashboard</Link>
              <Link href="/optimizer" className="hover:underline">Optimizer</Link>
              <a href="https://www.comet.com/opik" target="_blank" rel="noopener noreferrer" className="hover:underline">Opik</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
