import { motion } from 'framer-motion';
import { ShieldAlert, TrendingUp, Briefcase, ArrowLeft } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';
import { SkillTags } from '../components/SkillTags';
import SuggestionCard from '../components/SuggestionCard';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

import { useLocation, Navigate, Link } from 'react-router-dom';

const dummyData = {
  match_percentage: 75,
  matched_skills: ["Python", "React", "TypeScript", "Node.js", "Git"],
  missing_skills: ["Docker", "AWS", "GraphQL", "Kubernetes"],
  score: 82
};

const generateRecommendations = (data) => {
  const recs = [];
  
  if (data.missing_skills && data.missing_skills.length > 0) {
    recs.push({
      title: `Bridge the ${data.missing_skills[0]} Gap`,
      description: `The assigned job description heavily indexes on ${data.missing_skills[0]}. Consider expanding any personal projects or independent coursework where you utilized it onto your resume document.`,
      actionText: "How to fix this",
      explanation: `Companies use Automated Tracking Systems (ATS) to scan resumes for exactly what they asked for. Because this specific skill is missing from your text, the system might automatically rank you lower! To fix this, simply find a place under a "Projects", "Experience", or "Skills" section where you can honestly mention ${data.missing_skills[0]}. Even if you just took a tutorial on it, listing it proves you know the fundamentals.`
    });
  } else {
    recs.push({
      title: "Elevate System Architecture Details",
      description: "You match perfectly on the core stacks. Enhance your resume by detailing the specific architectures and scale of the data you processed.",
      actionText: "Why does this matter?",
      explanation: "When you already have all the required skills, recruiters stop looking at WHAT you know, and start looking at HOW you used it. Instead of just saying 'Built a database', say 'Built a highly scalable database that handled 10,000 users per day'. Adding numbers and scale proves your seniority and immediately makes you stand out from junior applicants."
    });
  }
  
  if (data.missing_skills && data.missing_skills.length > 1) {
    recs.push({
      title: `Supplement ${data.missing_skills[1]} Knowledge`,
      description: `Your profile lacks explicit mentions of ${data.missing_skills[1]}. Even theoretical understanding or foundational knowledge should be formally listed as "Familiar with".`,
      actionText: "What does this mean?",
      explanation: `If you have ever read a book, watched a video, or understand the basic concept of ${data.missing_skills[1]}, you should not leave it off your resume! You can create a distinct category called "Familiar With" or "Exposure To" and list ${data.missing_skills[1]} there. This safely tells the employer you aren't an expert, but you know enough to learn it fast.`
    });
  } else {
    recs.push({
      title: "Optimize Keyword Density",
      description: "While you have a great match, ensure the exact terminology from the Job Description is mirrored in your bullet points to pass primitive ATS filters.",
      actionText: "How to mirror text",
      explanation: "Sometimes computers are very literal. If the job asks for 'Frontend Development' and your resume says 'UI Programming', you might not get credit! Take a second look at the job description and physically rewrite your bullet points to use the exact same vocabulary the employer used."
    });
  }

  recs.push({
    title: "Quantify Your Analytical Impact",
    description: "The AI detected verified capabilities, but ensure you attach numbers to them (e.g., 'Improved loading speed by 35%', or 'Reduced deployment runtime by 20%').",
    actionText: "How to quantify impact",
    explanation: "Numbers are the easiest thing for a human to read. Saying a project was 'very successful' is vague. Saying it 'generated $5,000' or 'saved 10 hours a week' proves exactly how valuable you are. Go through every bullet point on your resume and try to add a percentage, a dollar amount, or a time metric to it."
  });

  recs.push({
    title: "Action Verb Kinetic Enhancement",
    description: "Replace passive verbs with strong, commanding action verbs. Instead of 'was responsible for', use 'Architected', 'Spearheaded', or 'Engineered'.",
    actionText: "Why verbs matter",
    explanation: "Starting sentences with 'Helped with' or 'Worked on' makes you sound passive, like you were just following orders. If you start your sentences with powerful action verbs like 'Engineered', 'Orchestrated', 'Designed', or 'Executed', it subconsciously tricks the reader into seeing you as a dominant leader who gets things done."
  });

  recs.push({
    title: "Executive Summary Alignment",
    description: "Ensure the top 30% of your resume immediately declares your authority. Consider adding a brief 'Professional Directive' that perfectly mirrors the core JD requirements.",
    actionText: "What is the top 30% rule?",
    explanation: "Recruiters typically only look at a resume for 6 seconds before making a decision, and they usually only read the top third of the page! If your best achievements are hidden at the bottom, they will never see them. Ensure your strongest skills, biggest metric, and a powerful opening summary are placed immediately at the top."
  });

  return recs;
};

const Result = () => {
  const location = useLocation();
  const data = location.state?.data || dummyData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add a brief subtle flash effect
      el.classList.add('bg-surface-variant/30', 'rounded-xl', '-mx-4', 'px-4', 'py-2', 'transition-all', 'duration-500');
      setTimeout(() => {
        el.classList.remove('bg-surface-variant/30', 'rounded-xl', '-mx-4', 'px-4', 'py-2', 'transition-all', 'duration-500');
      }, 1500);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 sm:pt-8 sm:pb-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 sm:mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6"
      >
        <div>
          <Badge className="mb-3 sm:mb-4">Analysis Complete</Badge>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">Kinetic Alignment Report</h1>
        </div>
        <div className="text-left sm:text-right bg-surface-container-low sm:bg-transparent p-4 sm:p-0 rounded-2xl sm:rounded-none w-full sm:w-auto ghost-border sm:border-0 border">
          <p className="text-xs sm:text-sm text-secondary uppercase tracking-widest mb-1 font-semibold">Overall Score</p>
          <div className="flex items-baseline gap-1 sm:justify-end">
            <span className="font-display text-4xl sm:text-5xl font-bold text-on-surface">{data.score}</span>
            <span className="text-base sm:text-xl text-secondary">/100</span>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Column - Main Stats */}
        <div className="lg:col-span-4 space-y-6 sm:space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card variant="high" className="flex flex-col items-center text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-surface-variant">
                <div className="h-full bg-primary-gradient w-3/4"></div>
              </div>
              <h3 className="font-display text-base sm:text-lg mb-6 text-on-surface">Alignment Index</h3>
              <CircularProgress value={data.match_percentage} />
              <p className="mt-8 text-secondary text-sm leading-relaxed max-w-[280px]">
                Your resume exhibits a strong match trajectory. Focus on closing the gap in cloud infrastructure to reach optimal alignment.
              </p>
            </Card>
          </motion.div>

          {/* Quick Metrics */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4 sm:gap-5"
          >
            <Card padding="sm" className="flex flex-col justify-between cursor-pointer hover:bg-surface-variant transition-colors" onClick={() => scrollToSection('missing-skills')}>
              <ShieldAlert className="w-5 h-5 text-primary mb-2" />
              <div>
                <p className="text-xl sm:text-2xl font-display font-bold">{data.missing_skills.length}</p>
                <p className="text-[10px] text-secondary uppercase tracking-wider mt-0.5 font-semibold">Gaps Found</p>
              </div>
            </Card>
            <Card padding="sm" className="flex flex-col justify-between cursor-pointer hover:bg-surface-variant transition-colors" onClick={() => scrollToSection('matched-skills')}>
              <TrendingUp className="w-5 h-5 text-logic-blue mb-2" />
              <div>
                <p className="text-xl sm:text-2xl font-display font-bold">{data.matched_skills.length}</p>
                <p className="text-[10px] text-secondary uppercase tracking-wider mt-0.5 font-semibold">Hits</p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - Details */}
        <div className="lg:col-span-8 space-y-6 sm:space-y-8">
          {/* Skills Analysis */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card>
              <div className="flex items-center gap-3 mb-6">
                <Briefcase className="w-5 h-5 text-primary" />
                <h2 className="font-display text-lg sm:text-xl">Skill Matrix</h2>
              </div>
              
              <div className="space-y-8">
                <div id="matched-skills">
                  <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-secondary mb-4 flex items-center gap-3">
                    <span className="w-6 h-[1px] bg-secondary/30"></span>
                    Verified Capabilities
                  </h3>
                  <SkillTags skills={data.matched_skills} type="matched" />
                </div>
                
                <div id="missing-skills">
                  <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-secondary mb-4 flex items-center gap-3">
                    <span className="w-6 h-[1px] bg-secondary/30"></span>
                    Missing Dependencies
                  </h3>
                  <SkillTags skills={data.missing_skills} type="missing" />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Suggestions */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <h2 className="font-display text-lg sm:text-xl mb-6">Strategic Recommendations</h2>
              <div className="space-y-4">
                {generateRecommendations(data).map((rec, index) => (
                  <SuggestionCard 
                    key={index}
                    title={rec.title}
                    description={rec.description}
                    actionText={rec.actionText}
                    explanation={rec.explanation}
                  />
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Result;
