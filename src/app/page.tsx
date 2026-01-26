import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center space-y-8">
          {/* Logo / Brand */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-5xl">🎯</span>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              StakeCommit
            </h1>
          </div>

          {/* Tagline */}
          <p className="text-2xl text-gray-300 max-w-2xl mx-auto">
            Commit to Learn. Stake to Prove. Build to Master.
          </p>

          {/* Value Prop */}
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Turn learning commitments into verified achievements with AI
            evaluation and financial stakes. No more abandoned courses.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/stake"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl font-semibold text-lg transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Start Staking
            </Link>
            <Link
              href="/submit"
              className="px-8 py-4 bg-gray-800 hover:bg-gray-700 rounded-xl font-semibold text-lg transition-colors border border-gray-700"
            >
              Try Evaluation Demo
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-bold text-blue-400">$400B</div>
            <div className="text-gray-400">Online Education Market</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-purple-400">97%</div>
            <div className="text-gray-400">Courses Never Finished</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-bold text-green-400">4</div>
            <div className="text-gray-400">AI Evaluation Dimensions</div>
          </div>
        </div>

        {/* How It Works */}
        <section id="how-it-works" className="mt-32">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Commit",
                description:
                  "Choose what you want to learn and set a 4-week timeline",
                icon: "📝",
              },
              {
                step: "2",
                title: "Stake",
                description:
                  "Put skin in the game with a crypto stake (e.g., 0.05 ETH)",
                icon: "💰",
              },
              {
                step: "3",
                title: "Learn & Submit",
                description:
                  "Each week, submit proof of what you learned",
                icon: "📚",
              },
              {
                step: "4",
                title: "Get Verified",
                description:
                  "AI evaluates your proof. Pass all weeks → get your stake back",
                icon: "✅",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-gray-800/50 rounded-xl p-6 text-center border border-gray-700"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-sm text-blue-400 font-semibold mb-2">
                  Step {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Evaluation Dimensions */}
        <section className="mt-32">
          <h2 className="text-3xl font-bold text-center mb-4">
            AI-Powered Evaluation
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Claude AI evaluates your learning proofs across 4 dimensions to
            ensure genuine progress, not just surface-level completion.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Authenticity",
                description:
                  "Is this genuinely in your own words? Or AI-generated copy-paste?",
                color: "from-blue-500 to-blue-600",
              },
              {
                title: "Depth",
                description:
                  "Surface-level facts vs conceptual understanding? Can you explain WHY?",
                color: "from-purple-500 to-purple-600",
              },
              {
                title: "Application",
                description:
                  "Just reading or actually building? Show us your projects.",
                color: "from-green-500 to-green-600",
              },
              {
                title: "Progress",
                description:
                  "Are you advancing week-over-week? Building on previous learning?",
                color: "from-orange-500 to-orange-600",
              },
            ].map((dim) => (
              <div
                key={dim.title}
                className="bg-gray-800/50 rounded-xl p-6 border border-gray-700"
              >
                <div
                  className={`inline-block px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${dim.color} mb-3`}
                >
                  {dim.title}
                </div>
                <p className="text-gray-300">{dim.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Dogfooding Section */}
        <section className="mt-32 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-8 border border-blue-800/50">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="text-6xl">🧪</div>
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Built It. Now Using It.
              </h3>
              <p className="text-gray-300 mb-4">
                I (Aleksa) staked 0.05 ETH on my own platform to learn Knowledge
                Graphs + Cognitive Neuroscience over 4 weeks. Week 1 due Feb 3,
                2026. My own AI will judge if I actually learned or faked it.
              </p>
              <Link
                href="/path"
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                View My Learning Path →
              </Link>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mt-32 text-center">
          <h2 className="text-3xl font-bold mb-8">Built With</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Claude AI",
              "Opik",
              "Next.js",
              "Foundry",
              "Base",
              "Arbitrum",
              "Wagmi",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-gray-800 rounded-full text-sm border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="mt-32 text-center pb-20">
          <h2 className="text-3xl font-bold mb-4">Ready to Commit?</h2>
          <p className="text-gray-400 mb-8">
            Stake on your learning goals and prove your progress with AI verification.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/stake"
              className="inline-block px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-xl transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Make a Commitment
            </Link>
            <Link
              href="/dashboard"
              className="inline-block px-10 py-5 bg-gray-800 hover:bg-gray-700 rounded-xl font-bold text-xl transition-colors border border-gray-700"
            >
              View Dashboard
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>
          StakeCommit - Built for Anthropic/Opik Hackathon 2026
        </p>
        <p className="mt-2">
          <a
            href="https://github.com"
            className="hover:text-gray-300 transition-colors"
          >
            GitHub
          </a>
          {" · "}
          <Link
            href="/optimizer"
            className="hover:text-gray-300 transition-colors"
          >
            Opik Optimizer
          </Link>
          {" · "}
          <Link
            href="/test"
            className="hover:text-gray-300 transition-colors"
          >
            Test Suite
          </Link>
          {" · "}
          <a
            href="https://www.comet.com/opik"
            className="hover:text-gray-300 transition-colors"
          >
            Opik Dashboard
          </a>
        </p>
      </footer>
    </div>
  );
}
