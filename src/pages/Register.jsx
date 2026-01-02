import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Eye, EyeOff, Baby } from 'lucide-react';

export default function Register() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        parentName: '',
        email: '',
        password: '',
        childName: '',
        childAge: '',
        childAvatar: '🦊'
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const avatars = ['🦊', '🐼', '🦁', '🐰', '🐱', '🐶', '🦄', '🐨', '🐯', '🦋'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
            return;
        }
        setLoading(true);
        try {
            await register({
                name: formData.parentName,
                email: formData.email,
                password: formData.password,
                isParent: true,
                children: [{
                    name: formData.childName,
                    age: formData.childAge,
                    avatar: formData.childAvatar
                }]
            });
            navigate('/play');
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div className="auth-page" dir="rtl">
            <div className="auth-container">
                <Link to="/" className="auth-logo">
                    <span className="logo-icon">🦊</span>
                    <span className="logo-text">فصيح كيدز</span>
                </Link>

                <div className="auth-card">
                    {step === 1 ? (
                        <>
                            <h1>أهلاً بك! 🎉</h1>
                            <p>أنشئ حساباً لبدء المغامرة</p>

                            <div className="step-indicator">
                                <div className="step active">1</div>
                                <div className="step-line"></div>
                                <div className="step">2</div>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="input-group">
                                    <User size={20} />
                                    <input
                                        type="text"
                                        placeholder="اسم ولي الأمر"
                                        value={formData.parentName}
                                        onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <Mail size={20} />
                                    <input
                                        type="email"
                                        placeholder="البريد الإلكتروني"
                                        value={formData.email}
                                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <Lock size={20} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="كلمة المرور"
                                        value={formData.password}
                                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                                        required
                                        minLength={6}
                                    />
                                    <button 
                                        type="button" 
                                        className="toggle-password"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                <button type="submit" className="btn btn-primary btn-block">
                                    التالي ←
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <h1>أضف طفلك! 👶</h1>
                            <p>أخبرنا عن بطلنا الصغير</p>

                            <div className="step-indicator">
                                <div className="step done">✓</div>
                                <div className="step-line active"></div>
                                <div className="step active">2</div>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="input-group">
                                    <Baby size={20} />
                                    <input
                                        type="text"
                                        placeholder="اسم الطفل"
                                        value={formData.childName}
                                        onChange={(e) => setFormData({...formData, childName: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="input-group">
                                    <input
                                        type="number"
                                        placeholder="العمر"
                                        min="3"
                                        max="16"
                                        value={formData.childAge}
                                        onChange={(e) => setFormData({...formData, childAge: e.target.value})}
                                        required
                                    />
                                </div>

                                <div className="avatar-selector">
                                    <label>اختر شخصية:</label>
                                    <div className="avatars-grid">
                                        {avatars.map(a => (
                                            <button
                                                key={a}
                                                type="button"
                                                className={`avatar-option ${formData.childAvatar === a ? 'selected' : ''}`}
                                                onClick={() => setFormData({...formData, childAvatar: a})}
                                            >
                                                {a}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                                        ← رجوع
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={loading}>
                                        {loading ? 'جاري الإنشاء...' : 'ابدأ المغامرة! 🚀'}
                                    </button>
                                </div>
                            </form>
                        </>
                    )}

                    <div className="auth-footer">
                        <p>لديك حساب؟ <Link to="/login">سجل دخول</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
