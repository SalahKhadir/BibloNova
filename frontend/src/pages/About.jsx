import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { LuServer, LuCpu, LuDatabase, LuSparkles } from 'react-icons/lu';

const stack = [
  {
    icon: LuServer,
    label: "Spring Boot 3.x",
    detail: "A reactive, modular backbone serving millions of paginated queries with sub-100ms latency.",
  },
  {
    icon: LuCpu,
    label: "React + Tailwind",
    detail: "A type-safe, server-aware frontend delivering an editorial reading experience across devices.",
  },
  {
    icon: LuDatabase,
    label: "MySQL — Tuned for Scale",
    detail: "Indexed, sharded, and analytics-ready — the literary archive lives here.",
  },
  {
    icon: LuSparkles,
    label: "Vertex AI — Fine-Tuned",
    detail: "A Gemini 2.5 model fine-tuned on curated literary corpora powers BibloBot and recommendations.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-[#1a0a0a] text-white font-sans selection:bg-red-900 selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[#800020] opacity-[0.05] rounded-full blur-[120px] pointer-events-none -z-10"></div>
        
        <div className="mx-auto max-w-4xl px-6 pt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#ff4d4d] font-semibold mb-6">Our manifesto</p>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] text-white">
            Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-[#ff4d4d]">literature</span> meets <br className="hidden md:block"/> intelligence.
          </h1>
          <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-3xl">
            BiblioNova was born from a simple conviction: the act of reading deserves the
            same care and craft as the books themselves. We are building a sanctuary where
            classical literature, modern fiction, and the frontier of artificial intelligence
            quietly converge.
          </p>
        </div>
      </section>

      {/* Vision article */}
      <section className="mx-auto max-w-3xl px-6 py-20 relative z-10">
        <article className="space-y-16 text-lg leading-[1.9] text-gray-300">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              The platform vision
            </h2>
            <div className="mt-6 h-px w-16 bg-[#ff4d4d]/60" />
            <p className="mt-8">
              The libraries of the world have always been more than collections — they are
              instruments of attention. BiblioNova continues that tradition with new tools:
              a context-aware companion that reads beside you, recommendation systems that
              listen rather than shout, and analytics that respect the quiet of the page.
            </p>
            <p className="mt-6">
              We are bridging classical literature with cutting-edge artificial intelligence
              and high-performance business analytics — not to replace the reader, but to
              return them to the center of the experience.
            </p>
          </div>

          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              A reader-first principle
            </h2>
            <div className="mt-6 h-px w-16 bg-[#ff4d4d]/60" />
            <p className="mt-8">
              Every interface decision in BiblioNova is measured against a single question:
              does this deepen attention, or fragment it? Our reader is built for long-form
              focus. Our AI surfaces meaning instead of noise. Our recommendations remember
              the reader you are becoming, not only the reader you have been.
            </p>
          </div>

          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Built for the long form
            </h2>
            <div className="mt-6 h-px w-16 bg-[#ff4d4d]/60" />
            <p className="mt-8">
              We believe a great library should outlive a trend cycle. BiblioNova is
              engineered to be enduring — performant under load, secure by default, and
              calm by design.
            </p>
          </div>
        </article>
      </section>

      {/* Architecture timeline */}
      <section className="border-t border-white/5 bg-[#111111]/50 relative z-10">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <p className="text-xs uppercase tracking-[0.3em] text-[#ff4d4d] font-semibold">Under the hood</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight text-white">Tech architecture</h2>
          <p className="mt-6 max-w-2xl text-gray-400 text-lg leading-relaxed">
            A handful of considered choices, made to last. Each layer is selected for
            reliability, performance, and the quality of the reader's experience.
          </p>

          <ol className="mt-16 relative border-l border-white/10 ml-4 md:ml-6">
            {stack.map((s) => (
              <li key={s.label} className="mb-14 ml-10 last:mb-0">
                <span className="absolute -left-[17px] grid place-items-center h-8 w-8 rounded-full border border-white/10 bg-[#1a1a1a] text-[#ff4d4d] shadow-[0_0_15px_rgba(255,77,77,0.15)]">
                  <s.icon className="h-4 w-4" />
                </span>
                <h3 className="font-display text-2xl font-bold text-white">{s.label}</h3>
                <p className="mt-3 text-gray-400 leading-relaxed max-w-2xl text-lg">
                  {s.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-3xl px-6 py-32 text-center relative z-10">
        <blockquote className="font-display text-3xl md:text-4xl leading-snug font-medium text-white italic">
          “A library is not a luxury but one of the necessities of life.”
        </blockquote>
        <p className="mt-6 text-sm uppercase tracking-[0.3em] text-gray-500 font-semibold">
          — Henry Ward Beecher
        </p>
        <Link
          to="/register"
          className="mt-14 inline-flex items-center justify-center gap-2 rounded-xl bg-[#800020] px-8 py-4 text-lg font-medium text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] hover:brightness-110 active:scale-95 transition-all duration-300"
        >
          Join BiblioNova
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default About;
