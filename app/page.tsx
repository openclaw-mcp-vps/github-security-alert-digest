export default function Home() {
  const faqs = [
    {
      q: "Which GitHub plans are supported?",
      a: "Works with any GitHub account — personal, Teams, or Enterprise. You need to grant read access to security alerts for your repositories."
    },
    {
      q: "How does the risk scoring work?",
      a: "We combine CVSS severity, exploit availability, affected repo criticality, and days-open into a single priority score so you fix what matters most first."
    },
    {
      q: "Can I cancel anytime?",
      a: "Yes. Cancel from your billing portal at any time. You keep access until the end of your billing period with no questions asked."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop drowning in{" "}
          <span className="text-[#58a6ff]">GitHub security alerts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Get a weekly digest that aggregates vulnerabilities across all your repos,
          scores them by real risk, and tells you exactly what to fix first.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Free Trial — $15/mo
        </a>
        <p className="text-xs text-[#6e7681] mt-3">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {["Risk-scored alerts", "10+ repos supported", "Weekly email digest", "Remediation guidance", "Dependabot + Code scanning"].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#8b949e] text-xs px-3 py-1 rounded-full">
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="text-xs font-semibold text-[#58a6ff] uppercase tracking-widest">Pro</span>
          <div className="mt-3 mb-1">
            <span className="text-5xl font-extrabold text-white">$15</span>
            <span className="text-[#8b949e] ml-1">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Per organization. Unlimited repositories.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "All repositories in your GitHub org",
              "Dependabot + secret + code scanning alerts",
              "Proprietary risk scoring algorithm",
              "Weekly digest email with fix guidance",
              "Slack webhook notifications",
              "CSV export for compliance reports"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#3fb950] mt-0.5 shrink-0">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] border-t border-[#21262d] pt-8">
        &copy; {new Date().getFullYear()} GitHub Security Alert Digest. All rights reserved.
      </footer>
    </main>
  );
}
