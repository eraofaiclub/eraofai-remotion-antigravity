import Image from "next/image";

const motionTypes = [
  "Kinetic typography (text animations)",
  "Explainer scenes (icons + transitions)",
  "Product demo overlays (cursor, highlights, callouts)",
  "Social shorts intros/outros",
  "Data storytelling charts in motion",
  "Logo stings + brand reveal",
  "Background loop animations",
  "Template-driven bulk video rendering",
];

const installSteps = [
  "Install Remotion in your project and run preview locally.",
  "Create reusable compositions (Intro, Main scene, CTA, Outro).",
  "Add data-driven props (title, bullet points, colors, logos).",
  "Connect Antigravity workflow to auto-generate scene data.",
  "Render final MP4 output and publish to YouTube/Shorts.",
];

const videoScript = [
  { time: "00:00 - 00:30", line: "Hook: Most people waste hours editing. Today I’ll show you how Remotion + Antigravity can automate motion graphics." },
  { time: "00:30 - 01:30", line: "What you’ll build: one reusable motion template that turns prompts/data into ready-to-publish video assets." },
  { time: "01:30 - 03:00", line: "What is Remotion: React-powered motion video framework for programmable scenes and batch rendering." },
  { time: "03:00 - 05:00", line: "How Antigravity helps: automate idea -> script blocks -> scene payload -> final render workflow." },
  { time: "05:00 - 07:00", line: "Install + setup walkthrough (project structure, composition files, render command)." },
  { time: "07:00 - 10:00", line: "Live demo: update one JSON payload and regenerate a completely different motion video." },
  { time: "10:00 - 12:00", line: "Use-cases for agencies: client intros, explainer snippets, launch teasers, social repurposing." },
  { time: "12:00 - 14:00", line: "Common mistakes + fixes: over-animating, timing mismatch, font performance, render settings." },
  { time: "14:00 - 15:00", line: "CTA: download templates + join ERAOFAI CLUB for full automation stack." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05070d] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05070d]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Image src="/eraofai-logo.svg" alt="Era of AI Club" width={150} height={32} priority />
            <span className="rounded-full border border-cyan-400/40 px-3 py-1 text-xs text-cyan-300">Video Landing Page</span>
          </div>
          <a href="https://www.eraofai.club" target="_blank" className="text-sm text-cyan-300 hover:text-cyan-200" rel="noreferrer">eraofai.club</a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-cyan-300">Era of AI Club</p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Remotion + Antigravity
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">Motion Automation Playbook</span>
            </h1>
            <p className="mt-5 text-white/75">
              Build programmable motion graphics with Remotion, automate scene generation with Antigravity workflows,
              and ship high-quality video content faster.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 px-4 py-2 text-sm">No-nonsense workflow</span>
              <span className="rounded-full border border-white/20 px-4 py-2 text-sm">Agency-ready templates</span>
              <span className="rounded-full border border-white/20 px-4 py-2 text-sm">Fast content ops</span>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-6">
            <h2 className="text-xl font-semibold">What this “insider skill” gives you</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li>• Reusable video compositions driven by structured inputs.</li>
              <li>• Automated scene assembly from prompts, notes, or script blocks.</li>
              <li>• Faster batch content production for YouTube + Shorts + client deliverables.</li>
              <li>• Clean handoff between creative strategy and production rendering.</li>
            </ul>
          </div>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-semibold">Motion graphics you can build</h3>
            <ul className="mt-4 space-y-2 text-white/80">
              {motionTypes.map((type) => (
                <li key={type}>• {type}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-2xl font-semibold">Installation flow</h3>
            <ol className="mt-4 space-y-3 text-white/80">
              {installSteps.map((step, i) => (
                <li key={step}><span className="mr-2 text-cyan-300">{i + 1}.</span>{step}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-2xl font-semibold">15-minute YouTube script (ready)</h3>
          <div className="mt-5 space-y-3">
            {videoScript.map((part) => (
              <details key={part.time} className="rounded-xl border border-white/10 bg-[#0c101a] p-4">
                <summary className="cursor-pointer text-cyan-300">{part.time}</summary>
                <p className="mt-2 text-white/80">{part.line}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 p-8 text-center">
          <h3 className="text-3xl font-bold">Want the full template pack?</h3>
          <p className="mt-3 text-white/80">Join ERAOFAI CLUB and get production-ready automation templates.</p>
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
