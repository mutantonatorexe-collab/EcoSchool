import { useState } from 'react';
import { HelpCircle, ArrowRight, CheckCircle, XCircle, X, RotateCcw } from 'lucide-react';
import { quizzes } from '../data/quizzes';
import type { Quiz } from '../data/quizzes';

type QuizState = 'list' | 'active' | 'result';

export default function Quizzes() {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [quizState, setQuizState] = useState<QuizState>('list');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [, setAnswers] = useState<number[]>([]);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setQuizState('active');
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setCorrectCount(0);
    setAnswers([]);
  };

  const handleAnswer = () => {
    if (selectedAnswer === null || !activeQuiz) return;

    const currentQuestion = activeQuiz.questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctIndex;

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    setAnswers((prev) => [...prev, selectedAnswer]);
    setShowResult(true);
  };

  const nextQuestion = () => {
    if (!activeQuiz) return;

    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizState('result');
    }
  };

  const closeQuiz = () => {
    setActiveQuiz(null);
    setQuizState('list');
  };

  const currentQuestion = activeQuiz?.questions[currentQuestionIndex];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Викторины</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Проверь свои знания об экологии! Выбирай тему, отвечай на вопросы и получай баллы.
          </p>
        </div>
      </div>

      {/* Quiz List */}
      {quizState === 'list' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <HelpCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-sm text-gray-400">{quiz.questions.length} вопросов</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{quiz.title}</h3>
                <p className="text-gray-500 text-sm mb-6">{quiz.description}</p>
                <button
                  onClick={() => startQuiz(quiz)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-green-500 text-green-600 font-medium rounded-lg hover:bg-green-50 transition-colors"
                >
                  Начать <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Quiz Modal */}
      {(quizState === 'active' || quizState === 'result') && activeQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div>
                <h3 className="font-semibold text-gray-900">{activeQuiz.title}</h3>
                {quizState === 'active' && currentQuestion && (
                  <p className="text-sm text-gray-500">
                    Вопрос {currentQuestionIndex + 1} из {activeQuiz.questions.length}
                  </p>
                )}
              </div>
              <button
                onClick={closeQuiz}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quiz Content */}
            {quizState === 'active' && currentQuestion && (
              <div className="p-6">
                {/* Progress bar */}
                <div className="w-full h-2 bg-gray-100 rounded-full mb-6">
                  <div
                    className="h-full bg-green-500 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100}%` }}
                  />
                </div>

                <h4 className="text-lg font-semibold text-gray-900 mb-6">{currentQuestion.text}</h4>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => {
                    let optionClass = 'border-gray-200 hover:border-green-300 hover:bg-green-50';

                    if (showResult) {
                      if (index === currentQuestion.correctIndex) {
                        optionClass = 'border-green-500 bg-green-50';
                      } else if (index === selectedAnswer && index !== currentQuestion.correctIndex) {
                        optionClass = 'border-red-500 bg-red-50';
                      } else {
                        optionClass = 'border-gray-200 opacity-50';
                      }
                    } else if (selectedAnswer === index) {
                      optionClass = 'border-green-500 bg-green-50';
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => !showResult && setSelectedAnswer(index)}
                        disabled={showResult}
                        className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${optionClass}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 text-sm font-medium flex items-center justify-center shrink-0">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="text-gray-700">{option}</span>
                          {showResult && index === currentQuestion.correctIndex && (
                            <CheckCircle className="w-5 h-5 text-green-500 ml-auto shrink-0" />
                          )}
                          {showResult && index === selectedAnswer && index !== currentQuestion.correctIndex && (
                            <XCircle className="w-5 h-5 text-red-500 ml-auto shrink-0" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6">
                  {!showResult ? (
                    <button
                      onClick={handleAnswer}
                      disabled={selectedAnswer === null}
                      className="w-full py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                    >
                      Ответить
                    </button>
                  ) : (
                    <button
                      onClick={nextQuestion}
                      className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
                    >
                      {currentQuestionIndex < activeQuiz.questions.length - 1 ? 'Далее' : 'Узнать результат'}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Result */}
            {quizState === 'result' && (
              <div className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Результат</h3>
                <p className="text-gray-600 mb-2">
                  Вы ответили правильно на <span className="font-bold text-green-600">{correctCount}</span> из{' '}
                  <span className="font-bold">{activeQuiz.questions.length}</span> вопросов
                </p>
                <p className="text-lg font-semibold text-gray-900 mb-6">
                  {correctCount === activeQuiz.questions.length
                    ? 'Идеально! Вы настоящий эколог! 🌿'
                    : correctCount >= activeQuiz.questions.length / 2
                    ? 'Хороший результат! Продолжайте изучать экологию!'
                    : 'Не беда! Почитайте статьи и попробуйте снова!'}
                </p>
                <button
                  onClick={closeQuiz}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  К списку викторин
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
