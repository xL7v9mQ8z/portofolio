import { Shield, Lock, Terminal, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { profileData } from '../../data/mock';
import { smoothScrollTo } from '../../utils/animations';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-transparent pop-up-scroll">


      <div className="w-full px-6 lg:pl-32 lg:pr-12 xl:pl-48 xl:pr-16 relative z-10 flex flex-col items-start text-left">
        <div className="fade-in-scroll flex flex-col items-start">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-900 text-teal-400 font-mono text-sm mb-8 border border-gray-800 shadow-2xl">
            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
            <span>$ run ./greeting.sh</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6 break-words">
            <span className="gradient-text">{profileData.name}</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
            {profileData.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-start w-full">
            <Button
              size="lg"
              className="rounded-full gap-2 btn-animated"
              onClick={() => smoothScrollTo('projects')}
            >
              Lihat Proyek <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-full gap-2 btn-animated">
              Download CV
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-start gap-6 lg:gap-8 grayscale opacity-50">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-gray-600" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Cybersecurity</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-6 h-6 text-gray-600" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-6 h-6 text-gray-600" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
