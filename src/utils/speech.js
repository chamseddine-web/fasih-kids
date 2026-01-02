class SpeechService {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voices = [];
        this.loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => this.loadVoices();
        }
    }
    loadVoices() {
        this.voices = this.synth.getVoices();
    }
    getVoice(lang = 'en') {
        const priorities = lang === 'ar' ? ['ar-SA', 'ar-EG', 'ar'] : ['en-US', 'en-GB', 'en'];
        for (const p of priorities) {
            const v = this.voices.find(x => x.lang.startsWith(p));
            if (v) return v;
        }
        return this.voices[0];
    }
    speak(text, options = {}) {
        return new Promise((resolve) => {
            if (!this.synth) { resolve(); return; }
            this.synth.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = options.lang === 'ar' ? 'ar-SA' : 'en-US';
            u.voice = this.getVoice(options.lang || 'en');
            u.rate = options.rate || 0.8;
            u.pitch = options.pitch || 1.1;
            u.onend = () => resolve();
            u.onerror = () => resolve();
            this.synth.speak(u);
        });
    }
    speakEnglish(text) { return this.speak(text, { lang: 'en', rate: 0.7 }); }
    speakArabic(text) { return this.speak(text, { lang: 'ar', rate: 0.85 }); }
    mascotSpeak(text) { return this.speak(text, { lang: 'ar', rate: 0.9, pitch: 1.2 }); }
    stop() { if (this.synth) this.synth.cancel(); }
}
const speechService = new SpeechService();
export const speakEnglish = (t) => speechService.speakEnglish(t);
export const speakArabic = (t) => speechService.speakArabic(t);
export const mascotSpeak = (t) => speechService.mascotSpeak(t);
export const stopSpeech = () => speechService.stop();
export default speechService;
