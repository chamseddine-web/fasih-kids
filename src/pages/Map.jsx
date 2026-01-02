import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, CheckCircle, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Map() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const worlds = [
        {
            id: 1,
            name: 'غابة الكلمات',
            icon: '🌳',
            color: '#10b981',
            levels: [
                { id: 1, name: 'الألوان', completed: true, stars: 3 },
                { id: 2, name: 'الأرقام', completed: true, stars: 2 },
                { id: 3, name: 'الحيوانات', completed: false, current: true },
                { id: 4, name: 'الفواكه', locked: true },
                { id: 5, name: 'العائلة', locked: true },
            ]
        },
        {
            id: 2,
            name: 'مدينة القصص',
            icon: '🏰',
            color: '#8b5cf6',
            locked: true,
            levels: []
        },
        {
            id: 3,
            name: 'جزيرة المغامرات',
            icon: '🏝️',
            color: '#f59e0b',
            locked: true,
            levels: []
        },
    ];

    return (
        <div className="map-page" dir="rtl">
            <nav className="map-nav">
                <button className="btn-icon" onClick={() => navigate('/play')}>
                    <ArrowRight size={24} />
                </button>
                <h1>🗺️ خريطة المغامرة</h1>
            </nav>

            <div className="worlds-container">
                {worlds.map(world => (
                    <div key={world.id} className={`world-section ${world.locked ? 'locked' : ''}`}>
                        <div className="world-header" style={{ background: world.color }}>
                            <span className="world-icon">{world.icon}</span>
                            <h2>{world.name}</h2>
                            {world.locked && <Lock size={20} />}
                        </div>
                        
                        {!world.locked && (
                            <div className="levels-path">
                                {world.levels.map((level, i) => (
                                    <div key={level.id} className="level-wrapper">
                                        <div 
                                            className={`level-node ${level.completed ? 'completed' : ''} ${level.current ? 'current' : ''} ${level.locked ? 'locked' : ''}`}
                                            onClick={() => !level.locked && navigate(`/lesson/${level.id}`)}
                                        >
                                            {level.completed ? (
                                                <CheckCircle size={24} />
                                            ) : level.locked ? (
                                                <Lock size={20} />
                                            ) : (
                                                <span>{level.id}</span>
                                            )}
                                        </div>
                                        <span className="level-name">{level.name}</span>
                                        {level.completed && (
                                            <div className="level-stars">
                                                {[1,2,3].map(s => (
                                                    <Star key={s} size={12} fill={s <= level.stars ? '#fbbf24' : '#e5e7eb'} />
                                                ))}
                                            </div>
                                        )}
                                        {i < world.levels.length - 1 && <div className="path-line"></div>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
