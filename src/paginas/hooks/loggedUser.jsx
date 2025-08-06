import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'

// Hook personalizado para manejar el estado de autenticación con Firebase
export const useLoggedUser = () => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const auth = getAuth();
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                // También guardamos en localStorage para mantener consistencia
                localStorage.setItem('user', JSON.stringify({
                    uid: currentUser.uid,
                    email: currentUser.email,
                    displayName: currentUser.displayName
                }));
            } else {
                setUser(null);
                // Limpiar localStorage cuando no hay usuario
                localStorage.removeItem('user');
            }
            setIsLoading(false);
        });

        return () => unsubscribe(); 
    }, []);

    return { user, isLoading };
};





    