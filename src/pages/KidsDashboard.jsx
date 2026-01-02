import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Flame, Star, Gem } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function KidsDashboard() {
    const { user } = useAuth();
    const [showMascot, setShowMascot] = useState(true);
    const [showChest, setShowChest] = useState(false);

    const mascotMessages = [
        "مرحباً يا بطل! 🌟 جاهز للتعلم اليوم؟",
        "واو! شعلتك مشتعلة منذ " + (user?.streak || 0) + " أيام! 🔥",
        "هيا نكمل مغامرتنا! 🚀",
    ];
    const [mascotMessage] = useState(mascotMessages[Math.floor(Math.random() * mascotMessages.length)]);

    useEffect(() => {
        const lastReward = localStorage.getItem('last_daily_reward');
        const today = new Date().toDateString();
        if (lastReward !== today) setTimeout(() => setShowChest(true), 2000);
    }, []);

    const claimDailyReward = () => {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        localStorage.setItem('last_daily_reward', new Date().toDateString());
        setShowChest(false);
    };

    const xpForNextLevel = 150;
    const currentXpInLevel = (user?.xp || 0) % xpForNextLevel;
    const xpProgress = (currentXpInLevel / xpForNextLevel) * 100;

    return (
        <div className="kids-dashboard" dir="rtl">
            <nav className="kids-nav">
                <div className="nav-right">
                    <Link to="/profile" className="avatar-btn"><span className="avatar-emoji">{user?.avatar || '🦊'}</span></Link>
                    <span className="user-name">{user?.name || 'بطل'}</span>
                </div>
                <div className="nav-stats">
                    <div className="stat-pill fire"><Flame size={18} /><span>{user?.streak || 0}</span></div>
                    <div className="stat-pill xp"><Star size={18} /><span>{user?.xp || 0}</span></div>
                    <div className="stat-pill gems"><Gem size={18} /><span>{user?.gems || 0}</span></div>
                </div>
            </nav>
            <div className="level-progress-bar">
                <div className="level-info">
                    <span className="level-badge">المستوى {user?.level || 1}</span>
                    <span className="xp-text">{currentXpInLevel}/{xpForNextLevel} XP</span>
                </div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${xpProgress}%` }}></div></div>
            </div>
            {showMascot && (
                <div className="mascot-section" onClick={() => setShowMascot(false)}>
                    <div className="mascot-avatar">🦊</div>
                    <div className="mascot-bubble"><p>{mascotMessage}</p><span className="tap-hint">اضغط للإخفاء</span></div>
                </div>
            )}
            <div className="daily-challenge">
                <div className="challenge-header"><h3>⚡ تحدي اليوم</h3></div>
                <div className="challenge-content">
                    <p>أكمل درساً واحداً واربح <strong>+50 XP</strong> إضافي!</p>
                    <div className="challenge-progress"><div className="challenge-bar"><div className="challenge-fill" style={{ width: '0%' }}></div></div><span>0/1</span></div>
                </div>
            </div>
            <div className="actions-grid">
                <Link to="/lesson/daily" className="action-card primary">
                    <div className="card-icon">📚</div><h3>درس اليوم</h3><p>10 دقائق من المتعة!</p><div className="card-reward">+30 XP</div>
                </Link>
                <Link to="/map" className="action-card"><div className="card-icon">🗺️</div><h3>خريطة المغامرة</h3><p>اكتشف عوالم جديدة</p></Link>
                <Link to="/games" className="action-card"><div className="card-icon">🎮</div><h3>الألعاب</h3><p>تعلم وأنت تلعب!</p></Link>
                <Link to="/leaderboard" className="action-card"><div className="card-icon">🏆</div><h3>المتصدرين</h3><p>من الأول هذا الأسبوع؟</p></Link>
                <Link to="/profile" className="action-card"><div className="card-icon">🎨</div><h3>شخصيتي</h3><p>غيّر مظهرك!</p></Link>
                <Link to="/shop" className="action-card"><div className="card-icon">🎁</div><h3>المتجر</h3><p>اشترِ إكسسوارات</p></Link>
            </div>
            <div className="badges-preview">
                <div className="section-header"><h3>🏅 شاراتي</h3><Link to="/profile" className="see-all">عرض الكل</Link></div>
                <div className="badges-row">
                    <div className="badge-item earned">🌟</div><div className="badge-item earned">🔥</div><div className="badge-item earned">📚</div>
                    <div className="badge-item locked">🏆</div><div className="badge-item locked">👑</div><div className="badge-item locked">💎</div>
                </div>
            </div>
            {showChest && (
                <div className="modal-overlay">
                    <div className="chest-modal">
                        <div className="chest-icon">🎁</div><h2>مكافأة يومية!</h2><p>افتح صندوقك اليومي</p>
                        <div className="chest-rewards"><span>+20 XP</span><span>+5 💎</span></div>
                        <button className="btn btn-primary btn-lg" onClick={claimDailyReward}>افتح الصندوق! 🎉</button>
                    </div>
                </div>
            )}
        </div>
    );
}
