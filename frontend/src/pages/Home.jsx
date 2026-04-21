import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      {/* Navbar with Glassmorphism */}
      <Navbar />

      {/* Hero Section */}
      <main className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pb-32 overflow-hidden flex flex-col justify-center min-h-screen">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-8">
            Your Library,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-stone to-brand-grey-orange">
              Redefined.
            </span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-xl text-brand-stone/70 mb-12">
            Experience the future of digital reading. Immerse yourself in a curated collection of knowledge, accessible anywhere, beautifully designed for you.
          </p>
          
          <div className="flex justify-center gap-4">
            <Link
              to="/register"
              className="bg-brand-stone text-brand-dark-red hover:bg-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 active:scale-95 shadow-lg"
            >
              Get Started
            </Link>
            <a
              href="#"
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-200 active:scale-95 backdrop-blur-sm"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Ambient Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-deep-red opacity-10 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-dark-red opacity-20 rounded-full blur-[100px] pointer-events-none"></div>
      </main>

      {/* Secondary Section to demonstrate brand-dark-red usage */}
      <section className="bg-brand-dark-red py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Curated Collections.</h2>
          <p className="text-lg text-brand-stone/80 max-w-3xl mx-auto">
            Discover a fast, intuitive way to organize and read your books. Our advanced cataloging tools bring order to your digital shelf with zero friction.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;