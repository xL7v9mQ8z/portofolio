import { Shield, Lock, Terminal, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { profileData } from '../../data/mock';
import { smoothScrollTo } from '../../utils/animations';
import profileImg from '../../assets/profile.png';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white pop-up-scroll">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-teal-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left fade-in-scroll">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-900 text-teal-400 font-mono text-sm mb-8 border border-gray-800 shadow-2xl">
            <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
            <span>$ run ./greeting.sh</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
            Halo, Saya <span className="gradient-text">{profileData.name}</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {profileData.bio}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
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

          <div className="mt-12 flex items-center gap-6 justify-center lg:justify-start grayscale opacity-50">
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold uppercase tracking-wider">Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-semibold uppercase tracking-wider">Code</span>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block fade-in-scroll">
          <div className="w-full h-[500px] bg-gray-100 rounded-2xl overflow-hidden relative group shadow-2xl">
            <img
              src={profileImg}
              alt={profileData.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Overlay elements */}
            <div className="absolute bottom-8 right-8 p-3 bg-white rounded-lg shadow-xl border border-gray-100 transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-teal-50 rounded-full">
                  <Shield className="w-4 h-4 text-teal-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900 leading-none">Cybersecurity engineering student</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
