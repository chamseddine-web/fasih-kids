import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Gem, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Shop() {
    const navigate = useNavigate();
    const { user, updateUser } = useAuth();
    const [activeTab, setActiveTab] = useState('accessories');

    const items = {
        accessories: [
            { id: 'hat_1', icon: '🎩', name: 'قبعة سحرية', price: 50, owned: true },
            { id: 'glasses_1', icon: '🕶️', name: 'نظارة شمسية', price: 30, owned: false },
            { id: 'crown_1', icon: '👑', name: 'تاج ذهبي', price: 100, owned: false },
            { id: 'bow_1', icon: '🎀', name: 'ببيونة', price: 25, owned: false },
            { id: 'star_1', icon: '⭐', name: 'نجمة متألقة', price: 75, owned: false },
            { id: 'heart_1', icon: '💖', name: 'قلب وردي', price: 40, owned: false },
        ],
        powerups: [
            { id: 'freeze', icon: '❄️', name: 'تجميد Streak', price: 50, description: 'احمِ شعلتك ليوم واحد' },
            { id: 'double_xp', icon: '2️⃣', name: 'XP مضاعف', price: 100, description: 'XP مضاعف لمدة ساعة' },
            { id: 'hint', icon: '💡', name: '5 تلميحات', price: 30, description: 'احصل على 5 تلميحات' },
        ],
        chests: [
            { id: 'bronze', icon: '📦', name: 'صندوق برونزي', price: 25, rewards: '🎁 جائزة عشوائية' },
            { id: 'silver', icon: '🎁', name: 'صندوق فضي', price: 75, rewards: '🎁🎁 جائزتان' },
            { id: 'gold', icon: '✨', name: 'صندوق ذهبي', price: 150, rewards: '🎁🎁🎁 + نادر!' },
        ]
    };

    const buyItem = (item) => {
        if ((user?.gems || 0) < item.price) {
            alert('جواهر غير كافية! 💎');
            return;
        }
        updateUser({ gems: (user?.gems || 0) - item.price });
        alert(`تم شراء ${item.name}! 🎉`);
    };

    return (
        <div className="shop-page" dir="rtl">
            <nav className="shop-nav">
                <button className="btn-icon" onClick={() => navigate('/play')}>
                    <ArrowRight size={24} />
                </button>
                <h1>🎁 المتجر</h1>
                <div className="gems-display">
                    <Gem size={20} />
                    <span>{user?.gems || 0}</span>
                </div>
            </nav>

            <div className="shop-tabs">
                <button className={`tab ${activeTab === 'accessories' ? 'active' : ''}`} onClick={() => setActiveTab('accessories')}>
                    🎨 إكسسوارات
                </button>
                <button className={`tab ${activeTab === 'powerups' ? 'active' : ''}`} onClick={() => setActiveTab('powerups')}>
                    ⚡ قوى خارقة
                </button>
                <button className={`tab ${activeTab === 'chests' ? 'active' : ''}`} onClick={() => setActiveTab('chests')}>
                    📦 صناديق
                </button>
            </div>

            <div className="shop-grid">
                {items[activeTab].map(item => (
                    <div key={item.id} className={`shop-item ${item.owned ? 'owned' : ''}`}>
                        <div className="item-icon">{item.icon}</div>
                        <h3>{item.name}</h3>
                        {item.description && <p className="item-desc">{item.description}</p>}
                        {item.rewards && <p className="item-rewards">{item.rewards}</p>}
                        {item.owned ? (
                            <span className="owned-badge">مملوك ✓</span>
                        ) : (
                            <button className="buy-btn" onClick={() => buyItem(item)}>
                                <Gem size={16} />
                                {item.price}
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
