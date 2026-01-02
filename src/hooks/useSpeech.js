import { useState, useCallback, useEffect } from 'react';
import { speakEnglish, speakArabic, mascotSpeak, stopSpeech } from '../utils/speech';

export function useSpeech() {
    const [speaking, setSpeaking] = useState(false);

    const sayEnglish = useCallback(async (text) => {
        setSpeaking(true);
        try { await speakEnglish(text); } finally { setSpeaking(false); }
    }, []);

    const sayArabic = useCallback(async (text) => {
        setSpeaking(true);
        try { await speakArabic(text); } finally { setSpeaking(false); }
    }, []);

    const sayMascot = useCallback(async (text) => {
        setSpeaking(true);
        try { await mascotSpeak(text); } finally { setSpeaking(false); }
    }, []);

    const stop = useCallback(() => { stopSpeech(); setSpeaking(false); }, []);

    useEffect(() => { return () => stopSpeech(); }, []);

    return { speaking, sayEnglish, sayArabic, sayMascot, stop };
}

export default useSpeech;
