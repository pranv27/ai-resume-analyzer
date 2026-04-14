import { useState } from 'react';
import { Lightbulb, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from './ui/Card';

const SuggestionCard = ({ title, description, actionText, explanation }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card variant="lowest" padding="sm" className="group hover:bg-surface-container-low sm:p-6 transition-all duration-300">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-logic-blue/10 flex items-center justify-center group-hover:bg-logic-blue/20 transition-colors">
            <Lightbulb className="w-5 h-5 text-logic-blue" />
          </div>
        </div>
        <div className="w-full">
          <h4 className="text-on-surface font-semibold mb-2">{title}</h4>
          <p className="text-sm text-secondary leading-relaxed mb-4">{description}</p>
          
          {actionText && explanation && (
            <div className="flex flex-col items-start w-full cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
              <button 
                className="text-sm text-logic-blue font-medium flex items-center gap-1 hover:text-primary transition-colors group/btn py-1"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsExpanded(!isExpanded);
                }}
              >
                {actionText} 
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 transition-transform " />
                ) : (
                  <ChevronDown className="w-4 h-4 transition-transform group-hover/btn:translate-y-0.5" />
                )}
              </button>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden w-full"
                  >
                    <div className="bg-surface-container-highest/50 p-4 sm:p-5 rounded-xl border border-surface-variant/30 relative">
                      <div className="absolute left-0 top-0 h-full w-1 bg-logic-blue rounded-l-xl"></div>
                      <p className="text-sm text-on-surface/90 leading-relaxed italic font-body">
                        {explanation}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default SuggestionCard;
