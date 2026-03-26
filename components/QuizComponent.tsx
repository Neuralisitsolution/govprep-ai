'use client';

import { useState } from 'react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: string;
  category: string;
}

interface QuizComponentProps {
  title: string;
  questions: Question[];
  quizId?: string;
}

export default function QuizComponent({ title, questions }: QuizComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    new Array(questions.length).fill(null)
  );
  const [showResult, setShowResult] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const current = questions[currentQuestion];
  const selectedAnswer = selectedAnswers[currentQuestion];
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === current.correctAnswer;

  const totalCorrect = selectedAnswers.reduce<number>(
    (acc, answer, idx) => acc + (answer === questions[idx].correctAnswer ? 1 : 0),
    0
  );

  function selectAnswer(index: number) {
    if (isAnswered) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = index;
    setSelectedAnswers(newAnswers);
    setShowExplanation(true);
  }

  function nextQuestion() {
    setShowExplanation(false);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  }

  function prevQuestion() {
    setShowExplanation(false);
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  function resetQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(questions.length).fill(null));
    setShowResult(false);
    setShowExplanation(false);
  }

  if (showResult) {
    const percentage = Math.round((totalCorrect / questions.length) * 100);
    return (
      <div className="card mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Quiz Complete!</h2>
        <div className="mt-6">
          <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-saffron-500 to-trigreen-500">
            <span className="text-3xl font-bold text-white">{percentage}%</span>
          </div>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
            You scored <strong>{totalCorrect}</strong> out of <strong>{questions.length}</strong>
          </p>
          <p className="mt-2 text-sm text-gray-500">
            {percentage >= 80 ? 'Excellent! Keep it up!' : percentage >= 60 ? 'Good effort! Review the explanations.' : 'Keep practicing! Review each explanation carefully.'}
          </p>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <button onClick={resetQuiz} className="btn-primary">
            Retry Quiz
          </button>
          <button onClick={() => { setShowResult(false); setCurrentQuestion(0); }} className="btn-secondary">
            Review Answers
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
        <span className="badge-saffron">
          {currentQuestion + 1}/{questions.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700" role="progressbar" aria-valuenow={currentQuestion + 1} aria-valuemin={1} aria-valuemax={questions.length}>
        <div
          className="h-full rounded-full bg-gradient-to-r from-saffron-500 to-trigreen-500 transition-all"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Difficulty badge */}
      <div className="mb-4 flex items-center gap-2">
        <span className={`badge ${current.difficulty === 'easy' ? 'bg-green-100 text-green-700' : current.difficulty === 'hard' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {current.difficulty}
        </span>
        <span className="badge bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">{current.category}</span>
      </div>

      {/* Question */}
      <p className="mb-6 text-base font-medium text-gray-900 dark:text-white">{current.question}</p>

      {/* Options */}
      <div className="space-y-3" role="radiogroup" aria-label="Answer options">
        {current.options.map((option, index) => {
          let optionClass = 'border-gray-200 bg-white hover:border-saffron-300 hover:bg-saffron-50 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-saffron-500';
          if (isAnswered) {
            if (index === current.correctAnswer) {
              optionClass = 'border-trigreen-500 bg-trigreen-50 dark:border-trigreen-400 dark:bg-trigreen-900/20';
            } else if (index === selectedAnswer && !isCorrect) {
              optionClass = 'border-red-500 bg-red-50 dark:border-red-400 dark:bg-red-900/20';
            } else {
              optionClass = 'border-gray-200 bg-gray-50 opacity-50 dark:border-gray-700 dark:bg-gray-900';
            }
          }

          return (
            <button
              key={index}
              onClick={() => selectAnswer(index)}
              disabled={isAnswered}
              className={`w-full rounded-lg border-2 p-4 text-left text-sm transition-all ${optionClass}`}
              role="radio"
              aria-checked={selectedAnswer === index}
            >
              <span className="font-medium">{option}</span>
              {isAnswered && index === current.correctAnswer && (
                <svg className="ml-2 inline h-5 w-5 text-trigreen-500" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {showExplanation && isAnswered && (
        <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
          <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300">Explanation</h4>
          <p className="mt-1 text-sm text-blue-800 dark:text-blue-200">{current.explanation}</p>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={prevQuestion}
          disabled={currentQuestion === 0}
          className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          Previous
        </button>
        <button
          onClick={nextQuestion}
          disabled={!isAnswered}
          className="btn-primary disabled:opacity-50"
        >
          {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
}
