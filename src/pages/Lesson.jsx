import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Volume2, Mic, CheckCircle, XCircle, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Lesson() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const [step, setStep] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);

    // Mock lesson data
    const lesson = {
        id: 1,
        title_ar: 'الألوان',
        title_en: 'Colors',
        xp_reward: 30,
        steps: [
            {
                type: 'intro',
                mascot: '🦊',
                message: 'مرحباً! اليوم سنتعلم الألوان بالإنجليزية! 🎨',
            },
            {
                type: 'vocabulary',
                word_en: 'Red',
                word_ar: 'أحمر',
                pronunciation: 'ريد',
                image: '🔴',
            },
            {
                type: 'vocabulary',
                word_en: 'Blue',
                word_ar: 'أزرق',
                pronunciation: 'بلو',
                image: '🔵',
            },
            {
                type: 'vocabulary',
                word_en: 'Green',
                word_ar: 'أخضر',
                pronunciation: 'جرين',
                image: '🟢',
            },
            {
                type: 'quiz',
                question: 'ما معنى "Red"؟',
                options: ['أزرق', 'أحمر', 'أخضر', 'أصفر'],
                correct: 1,
            },
            {
                type: 'quiz',
                question: 'كيف نقول "أزرق" بالإنجليزية؟',
                options: ['Red', 'Green', 'Blue', 'Yellow'],
                correct: 2,
            },
            {
                type: 'match',
                pairs: [
                    { en: 'Red', ar: 'أحمر' },
                    { en: 'Blue', ar: 'أزرق' },
                    { en: 'Green', ar: 'أخضر' },
                ],
            },
        ],
    };

    const currentStep = lesson.steps[step];
    const totalSteps = lesson.steps.length;
    const progress = ((step + 1) / totalSteps) * 100;

    const speak = (text) => {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.7;
        speechSynthesis.speak(utterance);
    };

    const handleAnswer = (index) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(index);
        const correct = index === currentStep.correct;
        setIsCorrect(correct);
        if (correct) {
            setScore(score + 10);
        }
        setTimeout(() => {
            nextStep();
        }, 1500);
    };

    const nextStep = () => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        if (step < totalSteps - 1) {
            setStep(step + 1);
        } else {
            completeLesson();
        }
    };

    const completeLesson = () => {
        setShowResult(true);
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 }
        });
        // Update user XP
        if (user) {
            updateUser({
                xp: (user.xp || 0) + lesson.xp_reward + score,
                lessonsCompleted: (user.lessonsCompleted || 0) + 1
            });
        }
    };

    const renderStep = () => {
        switch (currentStep.type) {
            case 'intro':
                return (
                    <div className="lesson-intro">
                        <div className="intro-mascot">{currentStep.mascot}</div>
                        <div className="intro-bubble">
                            <p>{currentStep.message}</p>
                        </div>
                        <button className="btn btn-primary btn-lg" onClick={nextStep}>
                            هيا نبدأ! 🚀
                        </button>
                    </div>
                );

            case 'vocabulary':
                return (
                    <div className="lesson-vocabulary">
                        <div className="vocab-image">{currentStep.image}</div>
                        <div className="vocab-word-en" onClick={() => speak(currentStep.word_en)}>
                            <Volume2 size={24} />
                            {currentStep.word_en}
                        </div>
                        <div className="vocab-word-ar">{currentStep.word_ar}</div>
                        <div className="vocab-pronunciation">🔊 {currentStep.pronunciation}</div>
                        <button className="btn btn-primary btn-lg" onClick={nextStep}>
                            التالي ←
                        </button>
                    </div>
                );

            case 'quiz':
                return (
                    <div className="lesson-quiz">
                        <h2>{currentStep.question}</h2>
                        <div className="quiz-options">
                            {currentStep.options.map((opt, i) => (
                                <button
                                    key={i}
                                    className={`quiz-option ${
                                        selectedAnswer === i
                                            ? isCorrect
                                                ? 'correct'
                                                : 'wrong'
                                            : ''
                                    } ${selectedAnswer !== null && i === currentStep.correct ? 'correct' : ''}`}
                                    onClick={() => handleAnswer(i)}
                                    disabled={selectedAnswer !== null}
                                >
                                    {opt}
                                    {selectedAnswer === i && (
                                        isCorrect ? <CheckCircle size={20} /> : <XCircle size={20} />
                                    )}
                                </button>
                            ))}
                        </div>
                        {selectedAnswer !== null && (
                            <div className={`feedback ${isCorrect ? 'success' : 'error'}`}>
                                {isCorrect ? '🎉 ممتاز!' : '😅 حاول مرة أخرى!'}
                            </div>
                        )}
                    </div>
                );

            case 'match':
                return (
                    <div className="lesson-match">
                        <h2>طابق الكلمات!</h2>
                        <p>اضغط على الكلمة الإنجليزية ثم العربية</p>
                        <div className="match-game">
                            <div className="match-column">
                                {currentStep.pairs.map((p, i) => (
                                    <button key={i} className="match-btn">{p.en}</button>
                                ))}
                            </div>
                            <div className="match-column">
                                {currentStep.pairs.map((p, i) => (
                                    <button key={i} className="match-btn">{p.ar}</button>
                                ))}
                            </div>
                        </div>
                        <button className="btn btn-primary btn-lg" onClick={nextStep}>
                            التالي ←
                        </button>
                    </div>
                );

            default:
                return null;
        }
    };

    if (showResult) {
        return (
            <div className="lesson-page" dir="rtl">
                <div className="lesson-result">
                    <div className="result-stars">
                        <Star size={48} fill={score >= 10 ? '#fbbf24' : '#e5e7eb'} />
                        <Star size={64} fill={score >= 20 ? '#fbbf24' : '#e5e7eb'} />
                        <Star size={48} fill={score >= 30 ? '#fbbf24' : '#e5e7eb'} />
                    </div>
                    <h1>🎉 أحسنت!</h1>
                    <p>لقد أكملت درس "{lesson.title_ar}"</p>
                    <div className="result-rewards">
                        <div className="reward-item">
                            <span>+{lesson.xp_reward + score}</span>
                            <span>XP</span>
                        </div>
                    </div>
                    <div className="result-actions">
                        <button className="btn btn-primary btn-lg" onClick={() => navigate('/play')}>
                            العودة للرئيسية 🏠
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="lesson-page" dir="rtl">
            {/* Header */}
            <nav className="lesson-nav">
                <button className="btn-icon" onClick={() => navigate('/play')}>
                    <ArrowRight size={24} />
                </button>
                <div className="lesson-progress">
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
                <div className="lesson-score">
                    <Star size={20} />
                    {score}
                </div>
            </nav>

            {/* Content */}
            <div className="lesson-content">
                {renderStep()}
            </div>
        </div>
    );
}
