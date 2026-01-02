import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();
const API_URL = 'https://api-kids.fasih.app/api';

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(null);

    useEffect(() => {
        const savedToken = localStorage.getItem('fasih_kids_token');
        const savedUser = localStorage.getItem('fasih_kids_user');
        if (savedToken && savedUser) {
            setToken(savedToken);
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password, isParent = false) => {
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, isParent })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            
            setToken(data.token);
            setUser(data.user);
            localStorage.setItem('fasih_kids_token', data.token);
            localStorage.setItem('fasih_kids_user', JSON.stringify(data.user));
            return data.user;
        } catch (err) {
            throw err;
        }
    };

    const register = async (formData) => {
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            
            setToken(data.token);
            setUser(data.user);
            localStorage.setItem('fasih_kids_token', data.token);
            localStorage.setItem('fasih_kids_user', JSON.stringify(data.user));
            return data.user;
        } catch (err) {
            throw err;
        }
    };

    // Demo login (sans API pour tester)
    const loginAsDemo = (type = 'kid') => {
        const demoUser = type === 'parent' ? {
            id: 'demo_parent',
            name: 'أحمد',
            email: 'demo@fasih.app',
            role: 'parent',
            subscription: 'premium',
            children: [
                { id: 'demo_kid_1', name: 'نور', avatar: '👧', level: 5, xp: 680, streak: 7, weeklyMinutes: 68, lessonsCompleted: 24, avgScore: 92 },
                { id: 'demo_kid_2', name: 'محمد', avatar: '👦', level: 3, xp: 280, streak: 3, weeklyMinutes: 45, lessonsCompleted: 12, avgScore: 85 }
            ]
        } : {
            id: 'demo_kid',
            name: 'نور',
            email: 'demo@fasih.app',
            role: 'kid',
            avatar: '🦊',
            level: 5,
            xp: 680,
            streak: 7,
            gems: 245,
            badges: ['first_day', 'streak_3', 'streak_7', 'vocab_50', 'perfect_lesson'],
            accessories: ['hat_1', 'glasses_2']
        };
        setUser(demoUser);
        setToken('demo_token');
        localStorage.setItem('fasih_kids_token', 'demo_token');
        localStorage.setItem('fasih_kids_user', JSON.stringify(demoUser));
        return demoUser;
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('fasih_kids_token');
        localStorage.removeItem('fasih_kids_user');
    };

    const updateUser = async (updates) => {
        // Update local state immediately
        const updated = { ...user, ...updates };
        setUser(updated);
        localStorage.setItem('fasih_kids_user', JSON.stringify(updated));

        // Sync with API if not demo
        if (token && token !== 'demo_token') {
            try {
                await fetch(`${API_URL}/kid/update`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(updates)
                });
            } catch (err) {
                console.error('Failed to sync with API:', err);
            }
        }
    };

    const addXP = async (amount, activityType = 'unknown', activityId = null) => {
        const newXP = (user?.xp || 0) + amount;
        const newLevel = Math.floor(newXP / 150) + 1;
        updateUser({ xp: newXP, level: newLevel });

        if (token && token !== 'demo_token') {
            try {
                await fetch(`${API_URL}/kid/add-xp`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ amount, activity_type: activityType, activity_id: activityId })
                });
            } catch (err) {
                console.error('Failed to add XP:', err);
            }
        }
    };

    const addGems = (amount) => {
        updateUser({ gems: (user?.gems || 0) + amount });
    };

    const addBadge = async (badgeId) => {
        if (!user?.badges?.includes(badgeId)) {
            updateUser({ badges: [...(user?.badges || []), badgeId] });

            if (token && token !== 'demo_token') {
                try {
                    await fetch(`${API_URL}/kid/badge`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({ badge_id: badgeId })
                    });
                } catch (err) {
                    console.error('Failed to add badge:', err);
                }
            }
        }
    };

    // API helper
    const api = async (endpoint, options = {}) => {
        const res = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                ...options.headers
            }
        });
        return res.json();
    };

    return (
        <AuthContext.Provider value={{ 
            user, 
            token,
            loading, 
            login, 
            register, 
            logout, 
            loginAsDemo,
            updateUser,
            addXP,
            addGems,
            addBadge,
            api
        }}>
            {children}
        </AuthContext.Provider>
    );
};
