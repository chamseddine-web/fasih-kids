import { Link } from 'react-router-dom';
import { Sparkles, Star, Trophy, Flame, Users, Shield, Play, ChevronLeft } from 'lucide-react';

export default function Home() {
    return (
        <div className="home-page" dir="rtl">
            {/* Hero Section */}
            <nav className="home-nav">
                <div className="logo">
                    <span className="logo-icon">🦊</span>
                    <span className="logo-text">فصيح كيدز</span>
                </div>
                <div className="nav-links">
                    <Link to="/login" className="btn btn-ghost">تسجيل دخول</Link>
                    <Link to="/register" className="btn btn-primary">ابدأ مجاناً</Link>
                </div>
            </nav>

            <section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Sparkles size={16} />
                        <span>تعلم ممتع وذكي للأطفال</span>
                    </div>
                    <h1>علّم طفلك الإنجليزية<br /><span className="gradient-text">بطريقة سحرية! ✨</span></h1>
                    <p>10 دقائق يومياً تكفي! دروس تفاعلية، ألعاب ممتعة، ومتابعة ذكية للأهل</p>
                    <div className="hero-cta">
                        <Link to="/register" className="btn btn-primary btn-lg">
                            <Play size={20} />
                            ابدأ المغامرة مجاناً
                        </Link>
                        <Link to="/login" className="btn btn-secondary btn-lg">
                            لدي حساب
                            <ChevronLeft size={20} />
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-num">+50,000</span>
                            <span className="stat-label">طفل سعيد</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">4.9 ⭐</span>
                            <span className="stat-label">تقييم الأهل</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">+200</span>
                            <span className="stat-label">درس تفاعلي</span>
                        </div>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="mascot-container">
                        <div className="mascot">🦊</div>
                        <div className="speech-bubble">مرحباً! أنا فصيح، صديقك في رحلة التعلم!</div>
                    </div>
                    <div className="floating-elements">
                        <span className="float-item">🎮</span>
                        <span className="float-item">📚</span>
                        <span className="float-item">🏆</span>
                        <span className="float-item">⭐</span>
                        <span className="float-item">🔥</span>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features">
                <h2>لماذا فصيح كيدز؟</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon fire">🔥</div>
                        <h3>نظام الحماس</h3>
                        <p>حافظ على الـ Streak واكسب مكافآت يومية!</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon star">⭐</div>
                        <h3>تقدم مرئي</h3>
                        <p>خريطة مغامرات وعوالم يكتشفها طفلك</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon trophy">🏆</div>
                        <h3>شارات وجوائز</h3>
                        <p>اجمع الشارات وافتح صناديق المفاجآت</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon game">🎮</div>
                        <h3>ألعاب تعليمية</h3>
                        <p>تعلم من خلال اللعب والمتعة</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon mic">🎤</div>
                        <h3>تصحيح النطق</h3>
                        <p>الذكاء الاصطناعي يصحح نطق طفلك</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon parent">👨‍👩‍👧</div>
                        <h3>متابعة الأهل</h3>
                        <p>تقارير أسبوعية ولوحة تحكم كاملة</p>
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="how-it-works">
                <h2>كيف يعمل فصيح كيدز؟</h2>
                <div className="steps">
                    <div className="step">
                        <div className="step-num">1</div>
                        <div className="step-icon">📱</div>
                        <h3>سجّل مجاناً</h3>
                        <p>أنشئ حساباً لطفلك في دقيقة واحدة</p>
                    </div>
                    <div className="step-arrow">→</div>
                    <div className="step">
                        <div className="step-num">2</div>
                        <div className="step-icon">🎯</div>
                        <h3>اختر المستوى</h3>
                        <p>اختبار قصير يحدد مستوى طفلك</p>
                    </div>
                    <div className="step-arrow">→</div>
                    <div className="step">
                        <div className="step-num">3</div>
                        <div className="step-icon">🚀</div>
                        <h3>ابدأ المغامرة</h3>
                        <p>10 دقائق يومياً من المتعة والتعلم</p>
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="pricing">
                <h2>خطط تناسب الجميع</h2>
                <div className="pricing-cards">
                    <div className="price-card">
                        <h3>مجاني</h3>
                        <div className="price">0 <span>ر.س</span></div>
                        <ul>
                            <li>✓ درس واحد يومياً</li>
                            <li>✓ 3 ألعاب أسبوعياً</li>
                            <li>✓ الشارات الأساسية</li>
                            <li>✗ تقارير الأهل</li>
                            <li>✗ بدون إعلانات</li>
                        </ul>
                        <Link to="/register" className="btn btn-secondary btn-block">ابدأ مجاناً</Link>
                    </div>
                    <div className="price-card popular">
                        <div className="popular-badge">الأكثر طلباً</div>
                        <h3>العائلة</h3>
                        <div className="price">49 <span>ر.س/شهر</span></div>
                        <ul>
                            <li>✓ دروس غير محدودة</li>
                            <li>✓ جميع الألعاب</li>
                            <li>✓ حتى 4 أطفال</li>
                            <li>✓ تقارير أسبوعية</li>
                            <li>✓ بدون إعلانات</li>
                            <li>✓ Streak Freeze</li>
                        </ul>
                        <Link to="/register" className="btn btn-primary btn-block">اشترك الآن</Link>
                    </div>
                    <div className="price-card">
                        <h3>سنوي</h3>
                        <div className="price">399 <span>ر.س/سنة</span></div>
                        <div className="savings">وفر 30%!</div>
                        <ul>
                            <li>✓ كل مميزات العائلة</li>
                            <li>✓ محتوى حصري</li>
                            <li>✓ أولوية الدعم</li>
                            <li>✓ شارات VIP</li>
                            <li>✓ Streak Freeze ∞</li>
                        </ul>
                        <Link to="/register" className="btn btn-secondary btn-block">اشترك سنوياً</Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials">
                <h2>ماذا يقول الأهل؟</h2>
                <div className="testimonials-grid">
                    <div className="testimonial">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <p>"ابني يحب فصيح! كل يوم يسألني متى وقت الدرس"</p>
                        <div className="author">- أم محمد، الرياض</div>
                    </div>
                    <div className="testimonial">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <p>"أفضل تطبيق تعليمي جربناه. النتائج واضحة خلال أسبوعين"</p>
                        <div className="author">- أبو سارة، جدة</div>
                    </div>
                    <div className="testimonial">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <p>"التقارير الأسبوعية رائعة! أعرف بالضبط تقدم أطفالي"</p>
                        <div className="author">- أم نورة، الدمام</div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="final-cta">
                <div className="cta-content">
                    <h2>جاهز لبدء المغامرة؟</h2>
                    <p>انضم لآلاف العائلات السعودية</p>
                    <Link to="/register" className="btn btn-primary btn-xl">
                        <Sparkles size={24} />
                        ابدأ مجاناً الآن!
                    </Link>
                </div>
                <div className="cta-mascot">🦊</div>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="logo-icon">🦊</span>
                        <span>فصيح كيدز</span>
                        <p>تعلم ممتع وذكي للأطفال</p>
                    </div>
                    <div className="footer-links">
                        <a href="#">عن فصيح</a>
                        <a href="#">الأسئلة الشائعة</a>
                        <a href="#">سياسة الخصوصية</a>
                        <a href="#">تواصل معنا</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2025 فصيح كيدز. جميع الحقوق محفوظة</p>
                </div>
            </footer>
        </div>
    );
}
