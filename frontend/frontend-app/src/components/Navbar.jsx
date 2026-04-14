import { Link, useLocation } from 'react-router-dom';
import { AlignLeft, Zap, Home, ArrowLeft } from 'lucide-react';
import { Button } from './ui/Button';

const Navbar = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b ghost-border backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-4">
          {!isLandingPage && (
            <button 
              onClick={() => window.history.back()} 
              className="text-secondary hover:text-primary transition-colors flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:bg-surface-variant/50 -ml-2" 
              title="Back"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-surface-container-highest flex items-center justify-center ghost-border group-hover:glow-shadow transition-shadow duration-300">
              <Zap className="text-primary w-4 h-4" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-on-surface">
              ResuMind<span className="text-primary">AI</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/" className="text-secondary hover:text-primary transition-colors flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full hover:bg-surface-variant/50" title="Home">
            <Home className="w-5 h-5 sm:w-6 sm:h-6" />
          </Link>
          {isLandingPage && (
            <Button to="/upload" size="sm">
              Get Started
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
