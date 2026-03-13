/* ============================================================
   Section: Final Quiz — 10-Question Identification Quiz
   Navigation: Previous, Next, Show Answer (locked until all seen)
   ============================================================ */
import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useScrollProgress';

const QUESTIONS = [
  {
    question: '__________ refers to a massive collection of data that is growing exponentially over time and is so complex that traditional management tools cannot process it efficiently.',
    options: ['Cloud Computing', 'Big Data', 'Data Mining', 'Artificial Intelligence'],
    correct: 1,
  },
  {
    question: '__________ is the type of data that is already stored in databases in an ordered manner, such as human-generated input or machine-generated logs.',
    options: ['Unstructured Data', 'Semi-structured Data', 'Structured Data', 'Raw Data'],
    correct: 2,
  },
  {
    question: '__________ is the characteristic of Big Data that refers to the speed at which data is generated and flows from sources like business processes and social media.',
    options: ['Volume', 'Velocity', 'Variety', 'Value'],
    correct: 1,
  },
  {
    question: '__________ refers to data with an unknown form or structure, such as images, videos, and audio files.',
    options: ['Structured Data', 'Semi-structured Data', 'Metadata', 'Unstructured Data'],
    correct: 3,
  },
  {
    question: '__________ is the specific characteristic of Big Data that focuses on the quality, accuracy, and reliability of the data, filtering out noise and errors.',
    options: ['Value', 'Velocity', 'Veracity', 'Volume'],
    correct: 2,
  },
  {
    question: '__________ is the process that examines large amounts of data to uncover hidden patterns, correlations, and other insights to help organizations identify new opportunities.',
    options: ['Data Warehousing', 'Edge Computing', 'Big Data Analytics', 'Cloud Storage'],
    correct: 2,
  },
  {
    question: '__________ refers to the usefulness and relevance of data, considered the most important aspect because it determines how data can be transformed into meaningful insights.',
    options: ['Veracity', 'Volume', 'Variety', 'Value'],
    correct: 3,
  },
  {
    question: '__________ is a type of data that appears to be structured but is not defined by a rigid table definition, such as data in XML or JSON files.',
    options: ['Structured Data', 'Semi-structured Data', 'Unstructured Data', 'Binary Data'],
    correct: 1,
  },
  {
    question: '__________ is the source of Big Data generated from sensors connected to electronic devices, including medical devices, meters, and household appliances.',
    options: ['Cloud Computing', 'Social Media', 'IoT (Internet of Things)', 'Web Scraping'],
    correct: 2,
  },
  {
    question: '__________ is the characteristic related to the enormous size of the data, which plays a crucial role in determining its value.',
    options: ['Velocity', 'Veracity', 'Variety', 'Volume'],
    correct: 3,
  },
];

function ConfettiParticle({ color, delay }) {
  const x = Math.random() * 100;
  const rotate = Math.random() * 360;

  return (
    <motion.div
      className="absolute w-2 h-2 rounded-sm"
      style={{ backgroundColor: color, left: `${x}%`, top: '50%' }}
      initial={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
      animate={{
        y: [0, -200 - Math.random() * 300],
        x: [(Math.random() - 0.5) * 200],
        opacity: [1, 1, 0],
        rotate: [0, rotate],
        scale: [1, 0.5],
      }}
      transition={{
        duration: 1.5 + Math.random(),
        delay,
        ease: 'easeOut',
      }}
    />
  );
}

function Confetti() {
  const colors = ['#00f0ff', '#ff00ff', '#ffd700', '#00ff88', '#ff6b35'];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 40 }).map((_, i) => (
        <ConfettiParticle key={i} color={colors[i % colors.length]} delay={i * 0.03} />
      ))}
    </div>
  );
}

export default function Quiz() {
  const [ref, inView] = useInView(0.2);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(Array(QUESTIONS.length).fill(null));
  const [revealed, setRevealed] = useState(Array(QUESTIONS.length).fill(false));
  const [visitedQuestions, setVisitedQuestions] = useState(new Set([0]));
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const allQuestionsVisited = visitedQuestions.size >= QUESTIONS.length;

  const score = useMemo(() => {
    return QUESTIONS.reduce((acc, q, i) => {
      return acc + (selected[i] === q.correct ? 1 : 0);
    }, 0);
  }, [selected]);

  const answeredCount = useMemo(() => {
    return selected.filter((s) => s !== null).length;
  }, [selected]);

  const handleSelect = useCallback((optionIndex) => {
    if (revealed[currentQ]) return; // already revealed, can't change
    setSelected((prev) => {
      const copy = [...prev];
      copy[currentQ] = optionIndex;
      return copy;
    });
  }, [currentQ, revealed]);

  const handleShowAnswer = useCallback(() => {
    if (!allQuestionsVisited) return;
    setRevealed((prev) => {
      const copy = [...prev];
      copy[currentQ] = true;
      return copy;
    });
    if (selected[currentQ] === QUESTIONS[currentQ].correct) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }
  }, [allQuestionsVisited, currentQ, selected]);

  const goTo = useCallback((index) => {
    if (index < 0 || index >= QUESTIONS.length) return;
    setCurrentQ(index);
    setVisitedQuestions((prev) => {
      const copy = new Set(prev);
      copy.add(index);
      return copy;
    });
  }, []);

  const handleFinish = useCallback(() => {
    setFinished(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2500);
  }, []);

  const q = QUESTIONS[currentQ];
  const currentSelected = selected[currentQ];
  const currentRevealed = revealed[currentQ];

  return (
    <section
      id="quiz"
      data-section="12"
      ref={ref}
      className="section-container min-h-screen bg-ambient relative"
    >
      {showConfetti && <Confetti />}

      <div className="max-w-3xl w-full mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-cyber-neon/60 tracking-[0.3em] uppercase">
            Big Data Questionnaire
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mt-2">
            Final{' '}
            <span className="gradient-text">Quiz</span>
          </h2>
          <p className="text-white/30 mt-3 text-sm font-mono">
            Identify the term or concept being described in each statement
          </p>
        </motion.div>

        {!finished ? (
          <motion.div
            className="glass rounded-3xl p-8 md:p-10 neon-border relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {/* Progress */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-white/30">
                Question {currentQ + 1} of {QUESTIONS.length}
              </span>
              <span className="text-xs font-mono text-white/30">
                Visited: {visitedQuestions.size}/{QUESTIONS.length}
              </span>
            </div>

            {/* Question dots */}
            <div className="flex items-center justify-center gap-1.5 mb-6">
              {QUESTIONS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentQ
                      ? 'bg-cyber-neon scale-125'
                      : revealed[i]
                        ? selected[i] === QUESTIONS[i].correct
                          ? 'bg-green-500/60'
                          : 'bg-red-500/60'
                        : selected[i] !== null
                          ? 'bg-white/30'
                          : visitedQuestions.has(i)
                            ? 'bg-white/15'
                            : 'bg-white/5'
                  }`}
                  title={`Question ${i + 1}`}
                />
              ))}
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-white/5 rounded-full mb-8 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyber-neon to-cyber-pink rounded-full"
                animate={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg md:text-xl font-display font-bold mb-8 leading-relaxed text-white/80">
                  {q.question}
                </h3>

                <div className="space-y-3">
                  {q.options.map((option, i) => {
                    let styleClass = 'glass hover:bg-white/5 cursor-pointer';

                    if (currentRevealed) {
                      if (i === q.correct) {
                        styleClass = 'bg-green-500/10 border-green-500/30';
                      } else if (i === currentSelected && i !== q.correct) {
                        styleClass = 'bg-red-500/10 border-red-500/30';
                      } else {
                        styleClass = 'glass opacity-50';
                      }
                    } else if (currentSelected === i) {
                      styleClass = 'glass-strong neon-border cursor-pointer';
                    }

                    return (
                      <motion.button
                        key={i}
                        onClick={() => handleSelect(i)}
                        className={`w-full text-left px-6 py-4 rounded-xl border border-white/5 transition-all duration-300 font-mono text-sm ${styleClass} ${
                          currentRevealed ? 'pointer-events-none' : ''
                        }`}
                        whileHover={!currentRevealed ? { x: 8 } : {}}
                        whileTap={!currentRevealed ? { scale: 0.98 } : {}}
                      >
                        <span className="text-white/20 mr-3">
                          {String.fromCharCode(65 + i)}.
                        </span>
                        <span className={currentSelected === i && !currentRevealed ? 'text-cyber-neon' : 'text-white/70'}>
                          {option}
                        </span>
                        {currentRevealed && i === q.correct && (
                          <span className="ml-2 text-green-400">✓</span>
                        )}
                        {currentRevealed && i === currentSelected && i !== q.correct && (
                          <span className="ml-2 text-red-400">✗</span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 gap-3">
              {/* Previous */}
              <motion.button
                onClick={() => goTo(currentQ - 1)}
                disabled={currentQ === 0}
                className={`px-5 py-2.5 rounded-xl font-mono text-sm transition-all duration-300 ${
                  currentQ === 0
                    ? 'bg-white/5 text-white/15 cursor-not-allowed'
                    : 'glass hover:bg-white/10 text-white/60 hover:text-white'
                }`}
                whileHover={currentQ > 0 ? { scale: 1.02 } : {}}
                whileTap={currentQ > 0 ? { scale: 0.98 } : {}}
              >
                ← Previous
              </motion.button>

              {/* Show Answer */}
              <motion.button
                onClick={handleShowAnswer}
                disabled={!allQuestionsVisited || currentRevealed}
                className={`px-5 py-2.5 rounded-xl font-mono text-sm transition-all duration-300 relative ${
                  !allQuestionsVisited
                    ? 'bg-white/5 text-white/15 cursor-not-allowed'
                    : currentRevealed
                      ? 'bg-green-500/10 text-green-400/50 cursor-not-allowed'
                      : 'glass neon-border text-cyber-neon hover:bg-cyber-neon/10 hover:text-cyber-neon'
                }`}
                whileHover={allQuestionsVisited && !currentRevealed ? { scale: 1.04 } : {}}
                whileTap={allQuestionsVisited && !currentRevealed ? { scale: 0.98 } : {}}
                title={!allQuestionsVisited ? `Visit all ${QUESTIONS.length} questions first (${visitedQuestions.size}/${QUESTIONS.length})` : ''}
              >
                {currentRevealed ? '✓ Revealed' : '👁 Show Answer'}
                {!allQuestionsVisited && (
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-white/20 whitespace-nowrap font-mono">
                    View all {QUESTIONS.length} Qs first
                  </span>
                )}
              </motion.button>

              {/* Next / Finish */}
              {currentQ < QUESTIONS.length - 1 ? (
                <motion.button
                  onClick={() => goTo(currentQ + 1)}
                  className="px-5 py-2.5 rounded-xl glass hover:bg-white/10 text-white/60 hover:text-white font-mono text-sm transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Next →
                </motion.button>
              ) : (
                <motion.button
                  onClick={handleFinish}
                  className="px-5 py-2.5 rounded-xl font-mono text-sm transition-all duration-300 bg-gradient-to-r from-cyber-neon/20 to-cyber-pink/20 text-white hover:from-cyber-neon/30 hover:to-cyber-pink/30"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Finish ✓
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          /* Final result */
          <motion.div
            className="glass rounded-3xl p-12 md:p-16 neon-border text-center relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', duration: 0.8 }}
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-cyber-neon/5 blur-[80px]" />
            </div>

            <div className="relative z-10">
              <motion.div
                className="text-7xl mb-6"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: 2 }}
              >
                {score === QUESTIONS.length ? '🏆' : score >= 7 ? '🎯' : score >= 5 ? '📖' : '📚'}
              </motion.div>

              <motion.div
                className="text-6xl md:text-7xl font-mono font-bold gradient-text mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
              >
                {score}/{QUESTIONS.length}
              </motion.div>

              <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                {score === QUESTIONS.length
                  ? 'Perfect Score! You\'ve Mastered Big Data.'
                  : score >= 8
                    ? 'Excellent Knowledge!'
                    : score >= 6
                      ? 'Great Job!'
                      : score >= 4
                        ? 'Good Effort!'
                        : 'Keep Learning!'}
              </h3>

              <p className="text-white/30 text-sm max-w-md mx-auto mb-8">
                {score === QUESTIONS.length
                  ? 'You demonstrated complete understanding of all Big Data concepts covered.'
                  : score >= 7
                    ? 'Strong understanding! Review a few topics to achieve perfect mastery.'
                    : 'Review the sections above to strengthen your understanding of Big Data.'}
              </p>

              {/* Review answers button */}
              <motion.button
                onClick={() => { setFinished(false); setCurrentQ(0); }}
                className="px-6 py-3 rounded-xl glass neon-border text-cyber-neon font-mono text-sm hover:bg-cyber-neon/10 transition-all duration-300"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
              >
                Review Answers
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
