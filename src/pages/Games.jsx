import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSpeech } from '../hooks/useSpeech';
import { ArrowRight, Lock, Star, Volume2, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

const GAMES = [
    { id: 'match', name: 'مطابقة الكلمات', icon: '🎯', xp: 15, color: '#ef4444', locked: false },
    { id: 'memory', name: 'لعبة الذاكرة', icon: '🧠', xp: 20, color: '#3b82f6', locked: false },
    { id: 'quiz', name: 'اختبار سريع', icon: '⚡', xp: 15, color: '#f59e0b', locked: false },
    { id: 'scramble', name: 'ترتيب الحروف', icon: '🔤', xp: 20, color: '#8b5cf6', locked: false },
    { id: 'listen', name: 'استمع وأجب', icon: '👂', xp: 25, color: '#ec4899', locked: true },
    { id: 'speak', name: 'تحدث معي', icon: '🎤', xp: 30, color: '#06b6d4', locked: true },
];

const WORDS = [
    { en: 'Apple', ar: 'تفاحة' }, { en: 'Cat', ar: 'قطة' }, { en: 'Dog', ar: 'كلب' },
    { en: 'Book', ar: 'كتاب' }, { en: 'Sun', ar: 'شمس' }, { en: 'Moon', ar: 'قمر' },
    { en: 'Fish', ar: 'سمكة' }, { en: 'Bird', ar: 'طائر' }, { en: 'House', ar: 'بيت' },
    { en: 'Car', ar: 'سيارة' }, { en: 'Tree', ar: 'شجرة' }, { en: 'Water', ar: 'ماء' },
];

const QUIZ_QUESTIONS = [
    { question: 'ما معنى Apple؟', options: ['قطة', 'تفاحة', 'كلب', 'سمكة'], correct: 1 },
    { question: 'كيف نقول "قطة" بالإنجليزية؟', options: ['Dog', 'Fish', 'Cat', 'Bird'], correct: 2 },
    { question: 'ما معنى Sun؟', options: ['قمر', 'نجمة', 'سحاب', 'شمس'], correct: 3 },
    { question: 'كيف نقول "كتاب" بالإنجليزية؟', options: ['Book', 'Pen', 'Paper', 'Desk'], correct: 0 },
    { question: 'ما معنى House؟', options: ['سيارة', 'شجرة', 'بيت', 'باب'], correct: 2 },
    { question: 'كيف نقول "ماء" بالإنجليزية؟', options: ['Fire', 'Water', 'Air', 'Earth'], correct: 1 },
    { question: 'ما معنى Bird؟', options: ['سمكة', 'قطة', 'طائر', 'كلب'], correct: 2 },
    { question: 'كيف نقول "شجرة" بالإنجليزية؟', options: ['Flower', 'Grass', 'Tree', 'Leaf'], correct: 2 },
];

export default function Games() {
    const navigate = useNavigate();
    const { addXP, addGems } = useAuth();
    const { sayEnglish, sayArabic } = useSpeech();
    const [activeGame, setActiveGame] = useState(null);
    const [gameState, setGameState] = useState({});

    const startGame = (game) => {
        if (game.locked) return;
        setActiveGame(game.id);
        if (game.id === 'match') initMatch();
        else if (game.id === 'memory') initMemory();
        else if (game.id === 'quiz') initQuiz();
        else if (game.id === 'scramble') initScramble();
    };

    // ============ MATCH GAME ============
    const initMatch = () => {
        const selected = [...WORDS].sort(() => Math.random() - 0.5).slice(0, 4);
        setGameState({
            words: selected,
            enWords: [...selected].sort(() => Math.random() - 0.5),
            arWords: [...selected].sort(() => Math.random() - 0.5),
            selectedEn: null, selectedAr: null,
            matched: [], score: 0, attempts: 0
        });
    };

    const selectMatch = (word, type) => {
        sayEnglish(type === 'en' ? word.en : '');
        if (type === 'ar') sayArabic(word.ar);
        const newState = { ...gameState };
        if (type === 'en') newState.selectedEn = word;
        else newState.selectedAr = word;
        
        if (newState.selectedEn && newState.selectedAr) {
            newState.attempts++;
            if (newState.selectedEn.en === newState.selectedAr.en) {
                newState.matched.push(newState.selectedEn.en);
                newState.score += 10;
                if (newState.matched.length === newState.words.length) {
                    setTimeout(() => endGame(newState.score), 500);
                }
            }
            setTimeout(() => setGameState(s => ({ ...s, selectedEn: null, selectedAr: null })), 500);
        }
        setGameState(newState);
    };

    // ============ MEMORY GAME ============
    const initMemory = () => {
        const selected = [...WORDS].sort(() => Math.random() - 0.5).slice(0, 6);
        const cards = [...selected.map(w => ({ ...w, type: 'en' })), ...selected.map(w => ({ ...w, type: 'ar' }))]
            .sort(() => Math.random() - 0.5)
            .map((c, i) => ({ ...c, id: i, flipped: false, matched: false }));
        setGameState({ cards, flipped: [], matched: [], score: 0, moves: 0 });
    };

    const flipCard = (card) => {
        if (card.flipped || card.matched || gameState.flipped.length >= 2) return;
        const text = card.type === 'en' ? card.en : card.ar;
        card.type === 'en' ? sayEnglish(text) : sayArabic(text);
        
        const newCards = gameState.cards.map(c => c.id === card.id ? { ...c, flipped: true } : c);
        const newFlipped = [...gameState.flipped, card];
        
        if (newFlipped.length === 2) {
            const [a, b] = newFlipped;
            const isMatch = a.en === b.en && a.type !== b.type;
            setTimeout(() => {
                setGameState(s => ({
                    ...s, moves: s.moves + 1,
                    cards: s.cards.map(c => isMatch && (c.id === a.id || c.id === b.id) ? { ...c, matched: true } : { ...c, flipped: c.matched }),
                    flipped: [],
                    matched: isMatch ? [...s.matched, a.en] : s.matched,
                    score: isMatch ? s.score + 15 : s.score
                }));
                if (isMatch && gameState.matched.length + 1 === 6) {
                    setTimeout(() => endGame(gameState.score + 15), 300);
                }
            }, 1000);
        }
        setGameState(s => ({ ...s, cards: newCards, flipped: newFlipped }));
    };

    // ============ QUIZ GAME ============
    const initQuiz = () => {
        const questions = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 5);
        setGameState({ questions, current: 0, score: 0, selected: null, showResult: false });
    };

    const answerQuiz = (index) => {
        if (gameState.selected !== null) return;
        const isCorrect = index === gameState.questions[gameState.current].correct;
        setGameState(s => ({ ...s, selected: index, score: isCorrect ? s.score + 20 : s.score }));
        
        if (isCorrect) sayArabic('ممتاز!');
        else sayArabic('حاول مرة أخرى');

        setTimeout(() => {
            if (gameState.current + 1 >= gameState.questions.length) {
                endGame(gameState.score + (isCorrect ? 20 : 0));
            } else {
                setGameState(s => ({ ...s, current: s.current + 1, selected: null }));
            }
        }, 1500);
    };

    // ============ SCRAMBLE GAME ============
    const initScramble = () => {
        const word = WORDS[Math.floor(Math.random() * WORDS.length)];
        const scrambled = word.en.split('').sort(() => Math.random() - 0.5);
        setGameState({ word, scrambled, answer: [], score: 0, round: 1, totalRounds: 5 });
    };

    const selectLetter = (letter, index) => {
        const newScrambled = [...gameState.scrambled];
        newScrambled.splice(index, 1);
        const newAnswer = [...gameState.answer, letter];
        setGameState(s => ({ ...s, scrambled: newScrambled, answer: newAnswer }));

        if (newAnswer.length === gameState.word.en.length) {
            const isCorrect = newAnswer.join('') === gameState.word.en;
            if (isCorrect) {
                sayEnglish(gameState.word.en);
                sayArabic('ممتاز!');
                setTimeout(() => {
                    if (gameState.round >= gameState.totalRounds) {
                        endGame(gameState.score + 20);
                    } else {
                        const newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
                        setGameState(s => ({
                            ...s, word: newWord,
                            scrambled: newWord.en.split('').sort(() => Math.random() - 0.5),
                            answer: [], score: s.score + 20, round: s.round + 1
                        }));
                    }
                }, 1000);
            } else {
                sayArabic('حاول مرة أخرى');
                setTimeout(() => {
                    setGameState(s => ({
                        ...s, scrambled: s.word.en.split('').sort(() => Math.random() - 0.5), answer: []
                    }));
                }, 1000);
            }
        }
    };

    const resetScramble = () => {
        setGameState(s => ({
            ...s, scrambled: s.word.en.split('').sort(() => Math.random() - 0.5), answer: []
        }));
    };

    // ============ END GAME ============
    const endGame = (finalScore) => {
        confetti({ particleCount: 100, spread: 70 });
        addXP(finalScore, 'game', activeGame);
        addGems(Math.floor(finalScore / 10));
        setGameState({ completed: true, finalScore });
    };

    const exitGame = () => {
        setActiveGame(null);
        setGameState({});
    };

    // ============ RENDER ============
    if (!activeGame) {
        return (
            <div className="games-page" dir="rtl">
                <nav className="games-nav">
                    <button className="btn-icon" onClick={() => navigate('/play')}><ArrowRight size={24} /></button>
                    <h1>🎮 الألعاب</h1>
                    <div></div>
                </nav>
                <div className="games-grid">
                    {GAMES.map(game => (
                        <div key={game.id} className={`game-card ${game.locked ? 'locked' : ''}`} style={{ '--game-color': game.color }} onClick={() => startGame(game)}>
                            <div className="game-icon">{game.icon}</div>
                            {game.locked && <Lock className="lock-icon" size={24} />}
                            <h3>{game.name}</h3>
                            <span className="game-xp">XP {game.xp}+</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (gameState.completed) {
        return (
            <div className="games-page" dir="rtl">
                <div className="game-result">
                    <h1>🎉 أحسنت!</h1>
                    <div className="result-score">
                        <Star size={32} fill="#fbbf24" />
                        <span>{gameState.finalScore} XP</span>
                    </div>
                    <div className="result-buttons">
                        <button className="btn btn-primary" onClick={() => startGame(GAMES.find(g => g.id === activeGame))}>العب مرة أخرى</button>
                        <button className="btn btn-secondary" onClick={exitGame}>العودة</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="games-page" dir="rtl">
            <nav className="games-nav">
                <button className="btn-icon" onClick={exitGame}><ArrowRight size={24} /></button>
                <h1>{GAMES.find(g => g.id === activeGame)?.name}</h1>
                <div className="game-score"><Star size={20} />{gameState.score || 0}</div>
            </nav>

            {activeGame === 'match' && (
                <div className="match-game">
                    <div className="match-columns">
                        <div className="match-column">
                            <h3>English</h3>
                            {gameState.enWords?.map(w => (
                                <button key={w.en} className={`match-btn ${gameState.matched?.includes(w.en) ? 'matched' : ''} ${gameState.selectedEn?.en === w.en ? 'selected' : ''}`} onClick={() => selectMatch(w, 'en')} disabled={gameState.matched?.includes(w.en)}>
                                    <Volume2 size={16} /> {w.en}
                                </button>
                            ))}
                        </div>
                        <div className="match-column">
                            <h3>عربي</h3>
                            {gameState.arWords?.map(w => (
                                <button key={w.ar} className={`match-btn ${gameState.matched?.includes(w.en) ? 'matched' : ''} ${gameState.selectedAr?.en === w.en ? 'selected' : ''}`} onClick={() => selectMatch(w, 'ar')} disabled={gameState.matched?.includes(w.en)}>
                                    <Volume2 size={16} /> {w.ar}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeGame === 'memory' && (
                <div className="memory-game">
                    <div className="memory-grid">
                        {gameState.cards?.map(card => (
                            <div key={card.id} className={`memory-card ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`} onClick={() => flipCard(card)}>
                                <div className="card-inner">
                                    <div className="card-front">❓</div>
                                    <div className="card-back">{card.type === 'en' ? card.en : card.ar}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="memory-moves">المحاولات: {gameState.moves || 0}</p>
                </div>
            )}

            {activeGame === 'quiz' && gameState.questions && (
                <div className="quiz-game">
                    <div className="quiz-progress">السؤال {gameState.current + 1} / {gameState.questions.length}</div>
                    <div className="quiz-question">
                        <h2>{gameState.questions[gameState.current].question}</h2>
                        <div className="quiz-options">
                            {gameState.questions[gameState.current].options.map((opt, i) => (
                                <button key={i} className={`quiz-option ${gameState.selected === i ? (i === gameState.questions[gameState.current].correct ? 'correct' : 'wrong') : ''} ${gameState.selected !== null && i === gameState.questions[gameState.current].correct ? 'correct' : ''}`} onClick={() => answerQuiz(i)} disabled={gameState.selected !== null}>
                                    {opt}
                                    {gameState.selected === i && (i === gameState.questions[gameState.current].correct ? <CheckCircle size={20} /> : <XCircle size={20} />)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {activeGame === 'scramble' && gameState.word && (
                <div className="scramble-game">
                    <div className="scramble-progress">الكلمة {gameState.round} / {gameState.totalRounds}</div>
                    <div className="scramble-hint">
                        <span className="hint-emoji">💡</span>
                        <span>{gameState.word.ar}</span>
                    </div>
                    <div className="scramble-answer">
                        {gameState.word.en.split('').map((_, i) => (
                            <div key={i} className={`letter-slot ${gameState.answer[i] ? 'filled' : ''}`}>
                                {gameState.answer[i] || ''}
                            </div>
                        ))}
                    </div>
                    <div className="scramble-letters">
                        {gameState.scrambled?.map((letter, i) => (
                            <button key={i} className="letter-btn" onClick={() => selectLetter(letter, i)}>{letter}</button>
                        ))}
                    </div>
                    <button className="btn btn-secondary" onClick={resetScramble}><RotateCcw size={18} /> إعادة</button>
                </div>
            )}
        </div>
    );
}
