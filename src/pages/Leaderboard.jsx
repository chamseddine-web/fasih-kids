import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Trophy, Medal, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('weekly');

    const leaderboard = [
        { rank: 1, name: 'سارة', avatar: '👧', xp: 2450, streak: 14 },
        { rank: 2, name: 'محمد', avatar: '👦', xp: 2120, streak: 10 },
        { rank: 3, name: 'نورة', avatar: '👧', xp: 1890, streak: 8 },
        { rank: 4, name: user?.name || 'أنت', avatar: user?.avatar || '🦊', xp: user?.xp || 450, streak: user?.streak || 7, isUser: true },
        { rank: 5, name: 'عمر', avatar: '👦', xp: 1450, streak: 5 },
        { rank: 6, name: 'ليلى', avatar: '👧', xp: 1200, streak: 4 },
        { rank: 7, name: 'أحمد', avatar: '👦', xp: 980, streak: 3 },
        { rank: 8, name: 'ريم', avatar: '👧', xp: 750, streak: 2 },
    ];

    const getRankIcon = (rank) => {
        switch(rank) {
            case 1: return <Trophy size={24} className="gold" />;
            case 2: return <Medal size={24} className="silver" />;
            case 3: return <Award size={24} className="bronze" />;
            default: return <span className="rank-num">{rank}</span>;
        }
    };

    return (
        <div className="leaderboard-page" dir="rtl">
            <nav className="leaderboard-nav">
                <button className="btn-icon" onClick={() => navigate('/play')}>
                    <ArrowRight size={24} />
                </button>
                <h1>🏆 المتصدرين</h1>
            </nav>

            <div className="leaderboard-tabs">
                <button className={`tab ${activeTab === 'weekly' ? 'active' : ''}`} onClick={() => setActiveTab('weekly')}>
                    هذا الأسبوع
                </button>
                <button className={`tab ${activeTab === 'monthly' ? 'active' : ''}`} onClick={() => setActiveTab('monthly')}>
                    هذا الشهر
                </button>
                <button className={`tab ${activeTab === 'alltime' ? 'active' : ''}`} onClick={() => setActiveTab('alltime')}>
                    كل الوقت
                </button>
            </div>

            {/* Top 3 Podium */}
            <div className="podium">
                <div className="podium-item second">
                    <span className="podium-avatar">{leaderboard[1].avatar}</span>
                    <span className="podium-name">{leaderboard[1].name}</span>
                    <span className="podium-xp">{leaderboard[1].xp} XP</span>
                    <div className="podium-stand">2</div>
                </div>
                <div className="podium-item first">
                    <span className="crown">👑</span>
                    <span className="podium-avatar">{leaderboard[0].avatar}</span>
                    <span className="podium-name">{leaderboard[0].name}</span>
                    <span className="podium-xp">{leaderboard[0].xp} XP</span>
                    <div className="podium-stand">1</div>
                </div>
                <div className="podium-item third">
                    <span className="podium-avatar">{leaderboard[2].avatar}</span>
                    <span className="podium-name">{leaderboard[2].name}</span>
                    <span className="podium-xp">{leaderboard[2].xp} XP</span>
                    <div className="podium-stand">3</div>
                </div>
            </div>

            {/* Full List */}
            <div className="leaderboard-list">
                {leaderboard.slice(3).map(player => (
                    <div key={player.rank} className={`leaderboard-item ${player.isUser ? 'is-user' : ''}`}>
                        <div className="rank">{getRankIcon(player.rank)}</div>
                        <div className="player-avatar">{player.avatar}</div>
                        <div className="player-info">
                            <span className="player-name">{player.name}</span>
                            <span className="player-streak">🔥 {player.streak}</span>
                        </div>
                        <div className="player-xp">{player.xp} XP</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
