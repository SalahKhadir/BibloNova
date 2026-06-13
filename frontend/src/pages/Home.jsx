import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { 
  LuArrowRight, 
  LuBot, 
  LuSparkles, 
  LuBookOpenCheck, 
  LuLibrary, 
  LuCompass, 
  LuSkull, 
  LuRocket, 
  LuGhost 
} from 'react-icons/lu';

const features = [
  {
    icon: LuBot,
    title: "BibloBot AI Assistant",
    desc: "A real-time, context-aware RAG companion that reads alongside you — answer questions, summarize chapters, and explore meaning without leaving the page.",
  },
  {
    icon: LuSparkles,
    title: "Personalized Recommendations",
    desc: "Powered by a fine-tuned Gemini 2.5 engine, BiblioNova learns your taste with every page turned and predicts the next book you'll fall in love with.",
  },
  {
    icon: LuBookOpenCheck,
    title: "In-App Fluid Reader",
    desc: "A seamless, built-in PDF environment with elegant typography, focus modes, and frictionless navigation across your entire library.",
  },
];

const categories = [
  { name: "Mystery", icon: LuCompass, count: "1,240 titles" },
  { name: "Thriller", icon: LuSkull, count: "980 titles" },
  { name: "Sci-Fi", icon: LuRocket, count: "1,560 titles" },
  { name: "Classics", icon: LuLibrary, count: "2,310 titles" },
  { name: "Gothic", icon: LuGhost, count: "420 titles" },
  { name: "Discover", icon: LuSparkles, count: "Curated weekly" },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-[#1a0a0a] text-white font-sans selection:bg-red-900 selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#800020] opacity-[0.06] rounded-full blur-[120px] pointer-events-none -z-10"></div>
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 text-center z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ff4d4d]/30 bg-[#ff4d4d]/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[#ff4d4d] font-semibold">
            <LuSparkles className="h-3 w-3" /> Now in private beta
          </span>
          <h1 className="mt-8 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05]">
            The Intelligent <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-[#ff4d4d]">Sanctuary</span> for <br className="hidden sm:block" />
            Modern Readers
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-400 leading-relaxed">
            BiblioNova is an AI-powered smart library ecosystem — uniting timeless literature
            with a context-aware companion, predictive recommendations, and a reader built for
            depth.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#b3002d] px-8 py-4 text-lg font-medium text-white shadow-[0_0_20px_rgba(128,0,32,0.3)] hover:shadow-[0_0_30px_rgba(128,0,32,0.5)] hover:brightness-110 transition-all duration-300"
            >
              Begin your library
              <LuArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-lg text-white hover:bg-white/10 transition-colors"
            >
              Our vision
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative mx-auto max-w-7xl px-6 py-28 z-10">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#ff4d4d] font-semibold">Core pillars</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">
            Built for readers who expect more.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className="group relative rounded-2xl border border-white/10 bg-[#111111]/60 p-8 backdrop-blur-md hover:border-white/20 transition-colors"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#800020]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
              <div className="grid place-items-center h-12 w-12 rounded-xl bg-[#800020]/20 border border-[#800020]/50 text-[#ff4d4d]">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">{f.desc}</p>
              <div className="mt-6 h-px bg-gradient-to-r from-[#800020]/50 via-[#800020]/10 to-transparent" />
            </article>
          ))}
        </div>
      </section>

      {/* Interactive preview / categories */}
      <section className="relative border-y border-white/10 bg-[#1a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/50 to-transparent pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-6 py-28 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-[#ff4d4d] font-semibold">A glimpse inside</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-bold tracking-tight">
                A library shaped by your taste.
              </h2>
              <p className="mt-5 text-gray-400 text-lg">
                Explore the curated shelves waiting beyond the door. Every category is
                hand-picked, indexed, and ready to be served by BibloBot.
              </p>
            </div>
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#ff4d4d] hover:text-white transition-colors"
            >
              Unlock the full catalogue <LuArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((c, i) => (
              <div
                key={c.name}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-6 hover:border-white/20 transition-all duration-300"
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                  style={{
                    background:
                      i % 2 === 0
                        ? "radial-gradient(circle, #ff4d4d, transparent 70%)"
                        : "radial-gradient(circle, #800020, transparent 70%)",
                  }}
                />
                <div className="relative flex items-start justify-between z-10">
                  <div>
                    <p className="font-display text-2xl font-bold">{c.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-gray-500 font-semibold">
                      {c.count}
                    </p>
                  </div>
                  <c.icon className="h-6 w-6 text-[#ff4d4d] group-hover:scale-110 transition-transform" />
                </div>
                <div className="relative mt-8 flex gap-1.5 z-10">
                  {Array.from({ length: 8 }).map((_, k) => (
                    <div
                      key={k}
                      className="h-16 flex-1 rounded-sm bg-gradient-to-b from-[#800020]/40 to-[#800020]/10 group-hover:from-[#b3002d] group-hover:to-[#800020]/30 transition-colors duration-300"
                      style={{ opacity: 0.4 + (k % 4) * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative mx-auto max-w-4xl px-6 py-32 text-center z-10">
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
          Your next great read is <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#800020]">waiting</span>.
        </h2>
        <p className="mt-6 text-gray-400 text-lg">
          Join BiblioNova and step into a reading experience designed for the modern mind.
        </p>
        <Link
          to="/register"
          className="group mt-10 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#b3002d] px-8 py-4 text-lg font-medium text-white shadow-[0_0_20px_rgba(128,0,32,0.3)] hover:shadow-[0_0_30px_rgba(128,0,32,0.5)] hover:brightness-110 transition-all duration-300"
        >
          Create your account <LuArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default Home;