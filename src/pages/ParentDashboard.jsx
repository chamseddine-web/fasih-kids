import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Clock, TrendingUp, Target, Bell, Users, Settings, Calendar, Award, BookOpen, Lightbulb, Activity, Plus, X, Shield, Mail } from 'lucide-react';

export default function ParentDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [selectedChild, setSelectedChild] = useState(0);
    const [showAddChild, setShowAddChild] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [newChild, setNewChild] = useState({ name: '', avatar: '🦊', age: 7 });
    
    const children = user?.children || [
        { id: 1, name: 'نور', avatar: '👧', level: 5, xp: 680, streak: 7, weeklyMinutes: 68, lessonsCompleted: 12, avgScore: 92, wordsLearned: 156 },
        { id: 2, name: 'محمد', avatar: '👦', level: 3, xp: 280, streak: 3, weeklyMinutes: 45, lessonsCompleted: 8, avgScore: 85, wordsLearned: 78 },
    ];
    const child = children[selectedChild];
    
    const weeklyData = [
        { day: 'سبت', minutes: 12 }, { day: 'أحد', minutes: 15 }, { day: 'إثنين', minutes: 10 },
        { day: 'ثلاثاء', minutes: 8 }, { day: 'أربعاء', minutes: 13 }, { day: 'خميس', minutes: 10 }, { day: 'جمعة', minutes: 0 },
    ];

    const recentActivity = [
        { type: 'lesson', title: 'درس الألوان', time: 'منذ ساعة', xp: 30, icon: '📚' },
        { type: 'game', title: 'لعبة الذاكرة', time: 'منذ 3 ساعات', xp: 20, icon: '🎮' },
        { type: 'badge', title: 'حصل على شارة أسبوع كامل', time: 'أمس', xp: 0, icon: '🏅' },
    ];

    const recommendations = [
        { icon: '💡', text: child.name + ' يحتاج تدريب أكثر على الأرقام', priority: 'high' },
        { icon: '⭐', text: 'ممتاز في المحادثة! جرب دروس القصص', priority: 'normal' },
    ];

    const AVATARS = ['🦊', '🐱', '🐶', '🐼', '🦁', '🐸', '🐵', '🦄', '🐰', '🐻'];

    const handleAddChild = () => {
        alert('تمت إضافة ' + newChild.name + ' بنجاح!');
        setShowAddChild(false);
        setNewChild({ name: '', avatar: '🦊', age: 7 });
    };

    const handleSaveSettings = () => {
        alert('تم حفظ الإعدادات بنجاح!');
        setShowSettings(false);
    };

    return (
        <div className="parent-dashboard" dir="rtl">
            <nav className="parent-nav">
                <div className="nav-brand">
                    <span className="logo-icon">🦊</span>
                    <span>فصيح كيدز</span>
                    <span className="badge-parent">الأهل</span>
                </div>
                <div className="nav-actions">
                    <button className="btn-icon"><Bell size={20} /></button>
                    <button className="btn-icon" onClick={() => setShowSettings(true)}><Settings size={20} /></button>
                    <button className="btn btn-ghost" onClick={() => { logout(); navigate('/'); }}>خروج</button>
                </div>
            </nav>

            <div className="dashboard-content">
                <div className="section-card">
                    <h3><Users size={20} /> أطفالي</h3>
                    <div className="children-list">
                        {children.map((c, i) => (
                            <button key={c.id} className={'child-btn ' + (selectedChild === i ? 'active' : '')} onClick={() => setSelectedChild(i)}>
                                <span className="child-avatar">{c.avatar}</span>
                                <span className="child-name">{c.name}</span>
                                <span className="child-streak">🔥 {c.streak}</span>
                            </button>
                        ))}
                        <button className="child-btn add" onClick={() => setShowAddChild(true)}>
                            <Plus size={20} />
                            <span>إضافة طفل</span>
                        </button>
                    </div>
                </div>

                <div className="stats-grid">
                    <div className="stat-card"><div className="stat-icon time"><Clock size={24} /></div><div className="stat-info"><span className="stat-value">{child.weeklyMinutes}</span><span className="stat-label">دقيقة هذا الأسبوع</span></div></div>
                    <div className="stat-card"><div className="stat-icon lessons"><BookOpen size={24} /></div><div className="stat-info"><span className="stat-value">{child.lessonsCompleted}</span><span className="stat-label">درس مكتمل</span></div></div>
                    <div className="stat-card"><div className="stat-icon score"><Award size={24} /></div><div className="stat-info"><span className="stat-value">{child.avgScore}%</span><span className="stat-label">متوسط الدرجات</span></div></div>
                    <div className="stat-card"><div className="stat-icon streak"><span className="emoji">🔥</span></div><div className="stat-info"><span className="stat-value">{child.streak}</span><span className="stat-label">أيام متتالية</span></div></div>
                </div>

                <div className="section-card">
                    <h3><Calendar size={20} /> النشاط الأسبوعي</h3>
                    <div className="bar-chart">
                        {weeklyData.map((d, i) => (
                            <div key={i} className="bar-item">
                                <div className="bar-container"><div className="bar-fill" style={{ height: Math.max((d.minutes / 20) * 100, 5) + '%' }}></div></div>
                                <span className="bar-label">{d.day}</span>
                                <span className="bar-value">{d.minutes}د</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="two-columns">
                    <div className="section-card">
                        <h3><TrendingUp size={20} /> التقدم</h3>
                        <div className="progress-items">
                            <div className="progress-item">
                                <div className="progress-header"><span>المستوى الحالي</span><span className="progress-value">المستوى {child.level}</span></div>
                                <div className="progress-bar"><div className="progress-fill" style={{ width: ((child.xp % 150) / 150) * 100 + '%' }}></div></div>
                            </div>
                            <div className="progress-item">
                                <div className="progress-header"><span>المفردات المكتسبة</span><span className="progress-value">{child.wordsLearned} كلمة</span></div>
                                <div className="progress-bar"><div className="progress-fill vocab" style={{ width: Math.min((child.wordsLearned / 500) * 100, 100) + '%' }}></div></div>
                            </div>
                        </div>
                    </div>
                    <div className="section-card">
                        <h3><Lightbulb size={20} /> توصيات الذكاء الاصطناعي</h3>
                        <div className="recommendations-list">
                            {recommendations.map((rec, i) => (
                                <div key={i} className={'recommendation-card ' + rec.priority}>
                                    <span className="rec-icon">{rec.icon}</span>
                                    <p>{rec.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="section-card">
                    <h3><Activity size={20} /> النشاط الأخير</h3>
                    <div className="activity-list">
                        {recentActivity.map((act, i) => (
                            <div key={i} className="activity-item">
                                <span className="activity-icon">{act.icon}</span>
                                <div className="activity-info"><span className="activity-title">{act.title}</span><span className="activity-time">{act.time}</span></div>
                                {act.xp > 0 && <span className="activity-xp">+{act.xp} XP</span>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {showAddChild && (
                <div className="modal-overlay" onClick={() => setShowAddChild(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>➕ إضافة طفل جديد</h2>
                            <button className="btn-icon" onClick={() => setShowAddChild(false)}><X size={24} /></button>
                        </div>
                        <div className="form-group">
                            <label>اسم الطفل</label>
                            <input type="text" value={newChild.name} onChange={e => setNewChild({...newChild, name: e.target.value})} placeholder="أدخل اسم الطفل" />
                        </div>
                        <div className="form-group">
                            <label>العمر</label>
                            <select value={newChild.age} onChange={e => setNewChild({...newChild, age: parseInt(e.target.value)})}>
                                <option value="4">4 سنوات</option>
                                <option value="5">5 سنوات</option>
                                <option value="6">6 سنوات</option>
                                <option value="7">7 سنوات</option>
                                <option value="8">8 سنوات</option>
                                <option value="9">9 سنوات</option>
                                <option value="10">10 سنوات</option>
                                <option value="11">11 سنة</option>
                                <option value="12">12 سنة</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>اختر الشخصية</label>
                            <div className="avatar-selector">
                                {AVATARS.map(avatar => (
                                    <button type="button" key={avatar} className={'avatar-opt ' + (newChild.avatar === avatar ? 'selected' : '')} onClick={() => setNewChild({...newChild, avatar: avatar})}>
                                        {avatar}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="modal-actions">
                            <button className="btn btn-primary" onClick={handleAddChild} disabled={!newChild.name}>إضافة الطفل</button>
                            <button className="btn btn-secondary" onClick={() => setShowAddChild(false)}>إلغاء</button>
                        </div>
                    </div>
                </div>
            )}

            {showSettings && (
                <div className="modal-overlay" onClick={() => setShowSettings(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>⚙️ إعدادات الرقابة الأبوية</h2>
                            <button className="btn-icon" onClick={() => setShowSettings(false)}><X size={24} /></button>
                        </div>
                        <div className="settings-section">
                            <h4>⏰ حد وقت الشاشة اليومي</h4>
                            <select defaultValue="30">
                                <option value="15">15 دقيقة</option>
                                <option value="30">30 دقيقة</option>
                                <option value="45">45 دقيقة</option>
                                <option value="60">ساعة واحدة</option>
                                <option value="0">بدون حد</option>
                            </select>
                        </div>
                        <div className="settings-section">
                            <h4>🎯 الهدف الأسبوعي</h4>
                            <select defaultValue="5">
                                <option value="3">3 دروس</option>
                                <option value="5">5 دروس</option>
                                <option value="7">7 دروس يومياً</option>
                                <option value="10">10 دروس</option>
                            </select>
                        </div>
                        <div className="settings-section">
                            <h4>📧 التقارير عبر البريد</h4>
                            <label className="toggle-label"><input type="checkbox" defaultChecked /><span>تقرير أسبوعي</span></label>
                            <label className="toggle-label"><input type="checkbox" /><span>تقرير شهري</span></label>
                        </div>
                        <div className="modal-actions">
                            <button className="btn btn-primary" onClick={handleSaveSettings}>حفظ الإعدادات</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
