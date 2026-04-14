import { Check, X } from 'lucide-react';

export const SkillTags = ({ skills, type = 'matched' }) => {
  const isMatched = type === 'matched';
  
  return (
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => {
        if (isMatched) {
          return (
            <div 
              key={index}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-surface-container-highest text-primary ghost-border hover:bg-surface-variant"
            >
              <Check className="w-4 h-4" />
              {skill}
            </div>
          );
        }
        
        return (
          <a 
            key={index}
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(skill + ' full course tutorial')}`}
            target="_blank"
            rel="noopener noreferrer"
            title={`Watch a tutorial for ${skill}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-surface-container-lowest text-secondary ghost-border hover:bg-surface-container-low hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4 opacity-50" />
            {skill}
          </a>
        );
      })}
    </div>
  );
};
