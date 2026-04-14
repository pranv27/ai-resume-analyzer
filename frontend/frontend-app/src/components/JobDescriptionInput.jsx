import { Type } from 'lucide-react';

const JobDescriptionInput = ({ value, onChange }) => {
  return (
    <div className="w-full flex-grow flex flex-col">
      <div className="relative group flex-grow flex flex-col h-full">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the job description or role requirements here..."
          className="w-full flex-grow min-h-[180px] sm:min-h-[220px] h-full bg-surface-container-lowest text-on-surface p-6 sm:p-8 rounded-2xl resize-none outline-none ghost-border focus:border-surface-variant transition-colors duration-300 placeholder:text-secondary/50 font-body text-sm sm:text-base leading-relaxed custom-scrollbar"
        />
      </div>
    </div>
  );
};

export default JobDescriptionInput;
