import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Crosshair } from 'lucide-react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden min-h-[calc(100vh-5rem)] flex items-center justify-center py-12 lg:py-0">
      {/* Background Glow Elements */}
      <div className="absolute top-1/4 -left-64 w-64 md:w-96 h-64 md:h-96 bg-primary/20 rounded-full blur-[128px] opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 md:w-[500px] h-80 md:h-[500px] bg-primary/10 rounded-full blur-[128px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 md:space-y-8 text-center lg:text-left relative"
        >
          <Badge variant="surface">ResuMind AI Engine</Badge>
          
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
            The <span className="text-transparent bg-clip-text bg-primary-gradient text-glow">Luminescent</span> Architect
          </h1>
          
          <p className="text-base sm:text-lg text-secondary max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Move beyond clinical AI tools. Step into a high-end digital environment that doesn't just parse data—it curates your professional velocity. Sync your resume with the perfect job description using Kinetic Intelligence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-2 md:pt-4 justify-center lg:justify-start">
            <Button to="/upload">
              Start Analysis <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative mt-8 lg:mt-0"
        >
          <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[320px] mx-auto">
            {/* Layered Cards representing abstraction */}
            <Card variant="highest" className="absolute inset-0 transform rotate-6 scale-95 opacity-50 blur-[2px] z-0"></Card>
            <Card variant="high" className="absolute inset-0 transform -rotate-3 scale-100 opacity-80 z-10"></Card>
            <Card variant="glass" className="absolute inset-0 flex flex-col justify-between z-20 shadow-[0_0_50px_rgba(255,106,0,0.1)]">
              <div className="space-y-4 sm:space-y-6">
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <Crosshair className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="space-y-2.5">
                  <div className="h-3 sm:h-4 w-1/3 bg-surface-variant rounded-md"></div>
                  <div className="h-3 sm:h-4 w-2/3 bg-surface-variant rounded-md"></div>
                  <div className="h-3 sm:h-4 w-1/2 bg-surface-variant rounded-md"></div>
                </div>
              </div>
              <Card variant="lowest" className="mt-6 sm:mt-8 p-4 sm:p-6 relative rounded-xl sm:rounded-2xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-surface-variant">
                  <div className="h-full bg-primary-gradient w-[82%] relative">
                    <div className="absolute inset-0 bg-primary blur-[8px] opacity-50"></div>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] sm:text-xs text-secondary mb-1 uppercase tracking-wider">Match Accuracy</p>
                    <p className="font-display text-3xl sm:text-4xl text-on-surface">82<span className="text-primary text-lg sm:text-xl">%</span></p>
                  </div>
                  <BarChart3 className="text-primary/50 w-8 sm:w-12 h-8 sm:h-12" />
                </div>
              </Card>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
