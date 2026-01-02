import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Edit2, Settings, LogOut, Star, Flame, Gem, Trophy, BookOpen, Gamepad2, Clock, Target } from 'lucide-react';

const AVATARS = ['🦊', '🐱', '🐶', '🐼', '🦁', '🐸', '🐵', '🦄', '🐰', '🐻', '🐨', '🐯'];

const ALL_BADGES = [
    { id: 'first_day', name: 'اليوم الأول', icon: '🌟', desc: 'أكملت أول درس' },
    { id: 'streak_3', name: '3 أيام متتالية', icon: '🔥', desc: '3 أيام شعلة' },
    { id: 'streak_7', name: 'أسبوع كامل', icon: '💪', desc: '7 أيام شعلة' },
    { id: 'streak_30', name: 'شهر كامل', icon: '🏆', desc: '30 يوم شعلة' },
    { id: 'vocab_50', name: '50 كلمة', icon: '📚', desc: 'تعلمت 50 كلمة' },
    { id: 'vocab_100', name: '100 كلمة', icon: '📖', desc: 'تعلمت 100 كلمة' },
    { id: 'perfect_lesson', name: 'درس مثالي', icon: '⭐', desc: 'درس بدون أخطاء' },
    { id: 'games_10', name: '10 ألعاب', icon: '🎮', desc: 'لعبت 10 ألعاب' },
    { id: 'quiz_champion', name: 'البطل', icon: '🥇', desc: 'فزت في 10 اختبارات' },
    { id: 'crown', name: 'الملك', icon: '👑', desc: 'وصلت للمستوى 10' },
];

export default function Profile() {
    const navigate = useNavigate();
    const { user, updateUser, logout } = useAuth();
    const [showAvatars, setShowAvatars] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [editName, setEditName] = useState(user?.name || '');

    const userBadges = user?.badges || [];
    const xpForNextLevel = 150;
    const currentXpInLevel = (user?.xp || 0) % xpForNextLevel;
    const xpProgress = (currentXpInLevel / xpForNextLevel) * 100;

    const selectAvatar = (avatar) => {
        updateUser({ avatar });
        setShowAvatars(false);
    };

    const saveName = () => {
        if (editName.trim()) {
            updateUser({ name: editName.trim() });
            setShowSettings(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="profile-page" dir="rtl">
            <nav className="profile-nav">
                <button className="btn-icon" onClick={() => navigate('/play')}><ArrowRight size={24} /></button>
                <h1>👤 ملفي الشخصي</h1>
                <button className="btn-icon" onClick={() => setShowSettings(true)}><Settings size={24} /></button>
            </nav>

            <div className="profile-content">
                {/* Avatar Section */}
                <div className="profile-avatar-section">
                    <div className="profile-avatar" onClick={() => setShowAvatars(true)}>
                        <span className="avatar-emoji">{user?.avatar || '🦊'}</span>
                        <button className="edit-avatar-btn"><Edit2 size={16} /></button>
                    </div>
                    <h2 className="profile-name">{user?.name || 'بطل'}</h2>
                    <div className="profile-level">
                        <span className="level-badge">المستوى {user?.level || 1}</span>
                    </div>
                    <div className="profile-xp-bar">
                        <div className="xp-bar-fill" style={{ width: `${xpProgress}%` }}></div>
                        <span className="xp-text">{currentXpInLevel} / {xpForNextLevel} XP</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="profile-stats-grid">
                    <div className="stat-card">
                        <Flame className="stat-icon fire" size={28} />
                        <span className="stat-value">{user?.streak || 0}</span>
                        <span className="stat-label">أيام متتالية</span>
                    </div>
                    <div className="stat-card">
                        <Star className="stat-icon xp" size={28} />
                        <span className="stat-value">{user?.xp || 0}</span>
                        <span className="stat-label">نقاط XP</span>
                    </div>
                    <div className="stat-card">
                        <Gem className="stat-icon gem" size={28} />
                        <span className="stat-value">{user?.gems || 0}</span>
                        <span className="stat-label">جواهر</span>
                    </div>
                    <div className="stat-card">
                        <Trophy className="stat-icon trophy" size={28} />
                        <span className="stat-value">{userBadges.length}</span>
                        <span className="stat-label">شارات</span>
                    </div>
                </div>

                {/* Detailed Stats */}
                <div className="profile-section">
                    <h3>📊 إحصائياتي</h3>
                    <div className="detailed-stats">
                        <div className="detail-stat">
                            <BookOpen size={20} />
                            <span>الدروس المكتملة</span>
                            <strong>{user?.lessonsCompleted || 0}</strong>
                        </div>
                        <div className="detail-stat">
                            <Gamepad2 size={20} />
                            <span>الألعاب</span>
                            <strong>{user?.gamesPlayed || 0}</strong>
                        </div>
                        <div className="detail-stat">
                            <Target size={20} />
                            <span>الكلمات المكتسبة</span>
                            <strong>{user?.wordsLearned || 0}</strong>
                        </div>
                        <div className="detail-stat">
                            <Clock size={20} />
                            <span>وقت التعلم</span>
                            <strong>{user?.weeklyMinutes || 0} دقيقة</strong>
                        </div>
                    </div>
                </div>

                {/* Badges Section */}
                <div className="profile-section">
                    <h3>🏅 شاراتي</h3>
                    <div className="badges-grid">
                        {ALL_BADGES.map(badge => {
                            const earned = userBadges.includes(badge.id);
                            return (
                                <div key={badge.id} className={`badge-card ${earned ? 'earned' : 'locked'}`}>
                                    <div className="badge-icon">{badge.icon}</div>
                                    <span className="badge-name">{badge.name}</span>
                                    {!earned && <div className="badge-lock">🔒</div>}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Logout Button */}
                <button className="logout-btn" onClick={handleLogout}>
                    <LogOut size={20} /> تسجيل الخروج
                </button>
            </div>

            {/* Avatar Selection Modal */}
            {showAvatars && (
                <div className="modal-overlay" onClick={() => setShowAvatars(false)}>
                    <div className="modal-content avatar-modal" onClick={e => e.stopPropagation()}>
                        <h2>اختر شخصيتك 🎨</h2>
                        <div className="avatars-grid">
                            {AVATARS.map(avatar => (
                                <button key={avatar} className={`avatar-option ${user?.avatar === avatar ? 'selected' : ''}`} onClick={() => selectAvatar(avatar)}>
                                    {avatar}
                                </button>
                            ))}
                        </div>
                        <button className="btn btn-secondary" onClick={() => setShowAvatars(false)}>إلغاء</button>
                    </div>
                </div>
            )}

            {/* Settings Modal */}
            {showSettings && (
                <div className="modal-overlay" onClick={() => setShowSettings(false)}>
                    <div className="modal-content settings-modal" onClick={e => e.stopPropagation()}>
                        <h2>⚙️ الإعدادات</h2>
                        <div className="settings-form">
                            <label>الاسم</label>
                            <input type="text" value={editName} onChange={e => setEditName(e.target.value)} placeholder="اسمك" />
                        </div>
                        <div className="settings-buttons">
                            <button className="btn btn-primary" onClick={saveName}>حفظ</button>
                            <button className="btn btn-secondary" onClick={() => setShowSettings(false)}>إلغاء</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
