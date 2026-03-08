import Image from "next/image";

const brandPillars = [
  "Technical & Capable — deep automation + AI architecture expertise",
  "No-Nonsense — clear communication, no fluff, outcome-first",
  "Modern & Premium — dark, futuristic, high-clarity visual system",
  "Trustworthy — security-first delivery with proper safeguards",
];

const motionTypes = [
  "Kinetic typography and cinematic text animation",
  "Explainer scenes for AI workflows and automations",
  "UI/product demo overlays with callouts",
  "Short-form intros/outros for Reels and YouTube",
  "Data storytelling animations and charts",
  "Logo reveals and branded stings",
  "Reusable template-based render pipelines",
];

const installFlow = [
  "Install and initialize Remotion project structure.",
  "Create reusable compositions: Intro, Main, CTA, Outro.",
  "Define props schema (headline, bullets, brand colors, logo).",
  "Use Antigravity to generate scene payloads from prompts/scripts.",
  "Render final MP4 outputs and publish across channels.",
];

const scriptBlocks = [
  ["00:00-00:30", "Hook: Stop manually editing every video. I’ll show how Remotion + Antigravity automates motion content."],
  ["00:30-01:30", "Outcome: one reusable motion system that turns structured input into publish-ready assets."],
  ["01:30-03:30", "What is Remotion: React-native way to program motion graphics and render at scale."],
  ["03:30-05:30", "How Antigravity fits: prompt/script -> scene data -> auto render workflow."],
  ["05:30-08:00", "Installation and setup walkthrough with practical folder structure."],
  ["08:00-11:00", "Live demo: swap payload and regenerate completely new output."],
  ["11:00-13:30", "Agency use-cases: client videos, explainers, launch snippets, repurposed content."],
  ["13:30-15:00", "CTA: join ERAOFAI CLUB for templates and production workflows."],
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05070d] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05070d]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image src="/eraofai-logo.svg" alt="Era of AI Club" width={170} height={34} priority />
            <span className="rounded-full border border-cyan-400/40 px-3 py-1 text-xs text-cyan-300">Brand-Compliant Build</span>
          </div>
          <a href="https://www.eraofai.club" target="_blank" rel="noreferrer" className="text-sm text-cyan-300 hover:text-cyan-200">
            eraofai.club
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-cyan-300">Era of AI Club</p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Remotion + Antigravity
              <span className="mt-1 block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Agentic Motion Automation System
              </span>
            </h1>
            <p className="mt-5 text-white/80">
              Agentic automation setup for businesses that want real work handled properly.
              This page shows exactly how to use Remotion + Antigravity to build scalable motion pipelines.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full border border-white/20 px-4 py-2">Architecture-first</span>
              <span className="rounded-full border border-white/20 px-4 py-2">Production-ready</span>
              <span className="rounded-full border border-white/20 px-4 py-2">No-fluff execution</span>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-6">
            <h2 className="text-2xl font-semibold">Brand Voice Alignment</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/85">
              {brandPillars.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-semibold">Motion Graphics You Can Produce</h3>
            <ul className="mt-4 space-y-2 text-white/80">
              {motionTypes.map((type) => (
                <li key={type}>• {type}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-semibold">Install + Use Flow</h3>
            <ol className="mt-4 space-y-3 text-white/80">
              {installFlow.map((step, i) => (
                <li key={step}>
                  <span className="mr-2 text-cyan-300">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-2xl font-semibold">YouTube Script (15 Minutes)</h3>
          <div className="mt-5 space-y-3">
            {scriptBlocks.map(([time, text]) => (
              <details key={time} className="rounded-xl border border-white/10 bg-[#0c101a] p-4">
                <summary className="cursor-pointer text-cyan-300">{time}</summary>
                <p className="mt-2 text-white/80">{text}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 p-8 text-center">
          <h3 className="text-3xl font-bold">Deploy Your Own Motion Automation Stack</h3>
          <p className="mt-3 text-white/80">Join ERAOFAI CLUB for templates, playbooks, and implementation support.</p>
          <a
            href="https://www.eraofai.club"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-full bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            Visit ERAOFAI CLUB
          </a>
        </section>
      </main>
    </div>
  );
}
