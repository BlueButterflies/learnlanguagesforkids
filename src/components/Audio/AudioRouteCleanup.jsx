
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const AudioRouteCleanup = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        return () => {
            if (
                typeof window !== 'undefined' &&
                window.speechSynthesis
            ) {
                window.speechSynthesis.cancel();
            }
        };
    }, [pathname]);

    return null;
};

export default AudioRouteCleanup;
