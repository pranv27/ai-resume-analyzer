import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Activity } from 'lucide-react';
import UploadBox from '../components/UploadBox';
import JobDescriptionInput from '../components/JobDescriptionInput';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!file || !jd) return;
    
    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('job_description', jd);

      const response = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const result = await response.json();
      navigate('/result', { state: { data: result } });
    } catch (error) {
      console.error("Error analyzing resume:", error);
      alert("Failed to analyze resume. Make sure the backend server is running.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-12 sm:pt-8 sm:pb-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10 sm:mb-12 text-center px-4"
      >
        <h1 className="font-display text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Initialize Analysis</h1>
        <p className="text-sm text-secondary max-w-md mx-auto">Provide your current coordinates (Resume) and target destination (Job Description).</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 text-left">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-full"
        >
          <Card className="h-full">
            <h2 className="font-display text-base sm:text-lg mb-3 sm:mb-5 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-surface-variant text-[10px] mb-0.5">1</span> 
              Upload Resume
            </h2>
            <UploadBox file={file} setFile={setFile} />
          </Card>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-full"
        >
          <Card className="h-full">
            <h2 className="font-display text-base sm:text-lg mb-3 sm:mb-5 flex items-center gap-2">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-surface-variant text-[10px] mb-0.5">2</span> 
              Define Requirement
            </h2>
            <JobDescriptionInput value={jd} onChange={setJd} />
          </Card>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-10 sm:mt-12 flex justify-center"
      >
        <Button
          onClick={handleAnalyze}
          disabled={!file || !jd || isAnalyzing}
          size="lg"
        >
          {isAnalyzing ? (
            <>
              <Activity className="w-5 h-5 animate-pulse" />
              Processing Core...
            </>
          ) : (
            <>
              Commence Scan <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </Button>
      </motion.div>
    </div>
  );
};

export default Upload;
