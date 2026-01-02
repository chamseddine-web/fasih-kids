import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isParent, setIsParent] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login, loginAsDemo } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const user = await login(email, password, isParent);
            navigate(user.role === 'parent' ? '/parent' : '/play');
        } catch (err) {
            setError('خطأ في البريد أو كلمة المرور');
        }
        setLoading(false);
    };

    const handleDemoLogin = (type) => {
        const user = loginAsDemo(type);
        navigate(user.role === 'parent' ? '/parent' : '/play');
    };

    return (
        <div className="auth-page" dir="rtl">
            <div className="auth-container">
                <Link to="/" className="auth-logo">
                    <span className="logo-icon">🦊</span>
                    <span className="logo-text">فصيح كيدز</span>
                </Link>
                <div className="auth-card">
                    <h1>مرحباً بعودتك! 👋</h1>
                    <p>سجل دخولك لمتابعة المغامرة</p>

                    {/* Demo Buttons */}
                    <div className="demo-section">
                        <p className="demo-label">🎮 جرب الآن بدون تسجيل:</p>
                        <div className="demo-buttons">
                            <button type="button" className="btn btn-demo kid" onClick={() => handleDemoLogin('kid')}>
                                <span>👶</span> دخول كطفل (نور)
                            </button>
                            <button type="button" className="btn btn-demo parent" onClick={() => handleDemoLogin('parent')}>
                                <span>👨‍👩‍👧</span> دخول كولي أمر
                            </button>
                        </div>
                    </div>

                    <div className="divider"><span>أو سجل دخول</span></div>

                    <div className="role-selector">
                        <button type="button" className={`role-btn ${!isParent ? 'active' : ''}`} onClick={() => setIsParent(false)}>
                            <span>👶</span> أنا طفل
                        </button>
                        <button type="button" className={`role-btn ${isParent ? 'active' : ''}`} onClick={() => setIsParent(true)}>
                            <span>👨‍👩‍👧</span> أنا ولي أمر
                        </button>
                    </div>
                    {error && <div className="error-msg">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <Mail size={20} />
                            <input type="email" placeholder="البريد الإلكتروني" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="input-group">
                            <Lock size={20} />
                            <input type={showPassword ? 'text' : 'password'} placeholder="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)} required />
                            <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                            {loading ? 'جاري الدخول...' : 'دخول 🚀'}
                        </button>
                    </form>
                    <div className="auth-footer">
                        <p>ليس لديك حساب؟ <Link to="/register">سجل الآن</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
