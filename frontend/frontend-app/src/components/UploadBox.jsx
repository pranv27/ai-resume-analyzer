import { useState, useRef } from 'react';
import { UploadCloud, CheckCircle2, File } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UploadBox = ({ file, setFile }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave' || e.type === 'drop') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    handleDrag(e);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleManualUploadClick = () => {
    // If not using htmlFor, you can manually trigger
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  return (
    <div className="w-full flex-grow">
      <div 
        className={`relative w-full h-full min-h-[180px] sm:min-h-[220px] rounded-2xl transition-all duration-300 p-6 sm:p-8 flex flex-col items-center justify-center text-center ghost-border
          ${isDragActive ? 'bg-surface-variant/40 scale-[1.02] border-primary/50 border' : 'bg-surface-container-lowest hover:bg-surface-container-lowest/80'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          ref={inputRef}
          type="file" 
          id="file-upload" 
          className="hidden" 
          accept=".pdf,.doc,.docx"
          onChange={handleChange}
        />
        
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.label 
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              htmlFor="file-upload" 
              className="cursor-pointer flex flex-col items-center w-full h-full justify-center"
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4 transition-colors duration-300
                ${isDragActive ? 'bg-primary/20' : 'bg-surface-container-highest group-hover:bg-surface-variant'}
              `}>
                <UploadCloud className={`w-6 h-6 sm:w-7 sm:h-7 ${isDragActive ? 'text-primary' : 'text-secondary'}`} />
              </div>
              <h3 className="font-display text-base sm:text-lg mb-2 text-on-surface">Upload your trajectory</h3>
              <p className="text-xs sm:text-sm text-secondary max-w-[250px] leading-relaxed">
                Drag and drop your resume here or <span className="text-primary hover:underline">browse files</span>. (PDF, DOCX)
              </p>
            </motion.label>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center w-full h-full"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-4">
                <File className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
              </div>
              <h3 className="font-display text-base sm:text-lg mb-1 text-on-surface flex items-center justify-center gap-2 max-w-[200px] sm:max-w-xs truncate">
                <span className="truncate">{file.name}</span>
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              </h3>
              <p className="text-xs sm:text-sm text-secondary mb-5">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <button 
                onClick={() => setFile(null)}
                className="text-xs text-primary hover:text-primary-container hover:underline uppercase tracking-wider font-semibold transition-colors"
                type="button"
              >
                Change File
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default UploadBox;
