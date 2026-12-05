import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { signInAnonymously } from '../../api/signAnonimUser';

const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            try {
                const {
                    data: { session },
                } = await supabase.auth.getSession();

                if (!session) {
                    await signInAnonymously();
                }
            } catch (error) {
                console.error('Auth error:', error);
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    if (loading) {
        return <div>Загрузка...</div>;
    }

    return children;
};

export default AuthProvider;