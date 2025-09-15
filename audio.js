// Audio Management System for Marathi Learning Platform
class AudioManager {
    constructor() {
        this.audioCache = new Map();
        this.isPlaying = false;
        this.currentAudio = null;
        this.speechSynthesis = window.speechSynthesis;
        this.voices = [];
        this.marathiVoice = null;
        
        this.init();
    }

    async init() {
        // Load available voices
        this.loadVoices();
        
        // Listen for voices changed event
        if (this.speechSynthesis) {
            this.speechSynthesis.addEventListener('voiceschanged', () => {
                this.loadVoices();
            });
        }

        // Preload common audio files
        this.preloadCommonAudio();
    }

    loadVoices() {
        this.voices = this.speechSynthesis?.getVoices() || [];
        
        // Try to find Marathi voice
        this.marathiVoice = this.voices.find(voice => 
            voice.lang === 'mr-IN' || voice.lang === 'mr'
        ) || this.voices.find(voice => 
            voice.lang.startsWith('hi') // Fallback to Hindi
        ) || this.voices[0]; // Fallback to first available voice

        console.log('Available voices:', this.voices.length);
        console.log('Selected Marathi voice:', this.marathiVoice?.name || 'None');
    }

    async preloadCommonAudio() {
        // In production, preload common phrases
        const commonPhrases = [
            'नमस्कार',
            'धन्यवाद',
            'माफ करा',
            'होय',
            'नाही'
        ];

        for (const phrase of commonPhrases) {
            this.cacheAudioForText(phrase);
        }
    }

    cacheAudioForText(text) {
        if (!this.audioCache.has(text)) {
            // In production, this would cache actual audio files
            this.audioCache.set(text, {
                text: text,
                cached: true,
                timestamp: Date.now()
            });
        }
    }

    async playText(text, options = {}) {
        try {
            // Stop any currently playing audio
            this.stopCurrentAudio();

            const playOptions = {
                rate: options.rate || 0.8,
                pitch: options.pitch || 1.0,
                volume: options.volume || 1.0,
                lang: options.lang || 'mr-IN',
                ...options
            };

            // Try to use Web Speech API first
            if (this.speechSynthesis && this.marathiVoice) {
                await this.playWithSpeechSynthesis(text, playOptions);
            } else {
                // Fallback to cached audio or API call
                await this.playWithAudioAPI(text, playOptions);
            }

            // Cache for future use
            this.cacheAudioForText(text);

        } catch (error) {
            console.error('Audio playback failed:', error);
            throw new Error('Audio playback not available');
        }
    }

    async playWithSpeechSynthesis(text, options) {
        return new Promise((resolve, reject) => {
            const utterance = new SpeechSynthesisUtterance(text);
            
            utterance.voice = this.marathiVoice;
            utterance.rate = options.rate;
            utterance.pitch = options.pitch;
            utterance.volume = options.volume;
            utterance.lang = options.lang;

            utterance.onstart = () => {
                this.isPlaying = true;
                this.currentAudio = utterance;
            };

            utterance.onend = () => {
                this.isPlaying = false;
                this.currentAudio = null;
                resolve();
            };

            utterance.onerror = (event) => {
                this.isPlaying = false;
                this.currentAudio = null;
                reject(new Error(`Speech synthesis error: ${event.error}`));
            };

            this.speechSynthesis.speak(utterance);
        });
    }

    async playWithAudioAPI(text, options) {
        // In production, this would call your backend API to get audio
        try {
            const audioUrl = await this.getAudioFromAPI(text, options);
            await this.playAudioFile(audioUrl);
        } catch (error) {
            console.warn('API audio failed, using speech synthesis fallback');
            if (this.speechSynthesis) {
                await this.playWithSpeechSynthesis(text, options);
            } else {
                throw error;
            }
        }
    }

    async getAudioFromAPI(text, options) {
        // Mock API call - in production, replace with actual endpoint
        const response = await fetch('/api/text-to-speech', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                language: 'marathi',
                voice: options.voice || 'default',
                speed: options.rate || 0.8
            })
        });

        if (!response.ok) {
            throw new Error('TTS API request failed');
        }

        const data = await response.json();
        return data.audioUrl;
    }

    async playAudioFile(audioUrl) {
        return new Promise((resolve, reject) => {
            const audio = new Audio(audioUrl);
            
            audio.onloadstart = () => {
                this.isPlaying = true;
                this.currentAudio = audio;
            };

            audio.onended = () => {
                this.isPlaying = false;
                this.currentAudio = null;
                resolve();
            };

            audio.onerror = () => {
                this.isPlaying = false;
                this.currentAudio = null;
                reject(new Error('Audio file playback failed'));
            };

            audio.play();
        });
    }

    stopCurrentAudio() {
        if (this.currentAudio) {
            if (this.currentAudio instanceof SpeechSynthesisUtterance) {
                this.speechSynthesis.cancel();
            } else if (this.currentAudio instanceof Audio) {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            }
            
            this.currentAudio = null;
            this.isPlaying = false;
        }
    }

    // Recording functionality
    async startRecording() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                }
            });

            const mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'audio/webm;codecs=opus'
            });

            const audioChunks = [];

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunks.push(event.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                
                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());
                
                // Process the recording
                await this.processRecording(audioBlob);
            };

            mediaRecorder.start(1000); // Collect data every second
            return mediaRecorder;

        } catch (error) {
            console.error('Recording start failed:', error);
            throw new Error('Microphone access denied or not available');
        }
    }

    async processRecording(audioBlob) {
        try {
            // In production, send to speech recognition API
            const analysis = await this.analyzeRecording(audioBlob);
            return analysis;
        } catch (error) {
            console.error('Recording processing failed:', error);
            return { success: false, error: error.message };
        }
    }

    async analyzeRecording(audioBlob) {
        // Mock analysis - in production, use actual speech recognition
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    confidence: 0.85,
                    transcript: 'नमस्कार',
                    pronunciation_score: 88,
                    feedback: 'Great pronunciation! Try to emphasize the second syllable more.'
                });
            }, 2000);
        });
    }

    // Audio visualization
    createAudioVisualizer(audioElement, canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return null;

        const ctx = canvas.getContext('2d');
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const analyzer = audioContext.createAnalyser();
        const source = audioContext.createMediaElementSource(audioElement);

        source.connect(analyzer);
        analyzer.connect(audioContext.destination);

        analyzer.fftSize = 256;
        const bufferLength = analyzer.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            if (this.isPlaying) {
                requestAnimationFrame(draw);
            }

            analyzer.getByteFrequencyData(dataArray);

            ctx.fillStyle = 'rgb(240, 240, 240)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const barWidth = (canvas.width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i] / 255 * canvas.height;

                const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
                gradient.addColorStop(0, '#FF6B35');
                gradient.addColorStop(1, '#F7931E');

                ctx.fillStyle = gradient;
                ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

                x += barWidth + 1;
            }
        };

        return { draw, audioContext };
    }

    // Utility methods
    getSupportedFormats() {
        const audio = document.createElement('audio');
        return {
            mp3: audio.canPlayType('audio/mpeg'),
            wav: audio.canPlayType('audio/wav'),
            ogg: audio.canPlayType('audio/ogg'),
            webm: audio.canPlayType('audio/webm')
        };
    }

    getVoicesList() {
        return this.voices.map(voice => ({
            name: voice.name,
            lang: voice.lang,
            isDefault: voice.default,
            isMarathi: voice.lang === 'mr-IN' || voice.lang === 'mr'
        }));
    }

    setPreferredVoice(voiceName) {
        const voice = this.voices.find(v => v.name === voiceName);
        if (voice) {
            this.marathiVoice = voice;
            console.log('Voice changed to:', voice.name);
        }
    }

    // Volume and speed controls
    setGlobalVolume(volume) {
        this.globalVolume = Math.max(0, Math.min(1, volume));
    }

    setGlobalSpeed(speed) {
        this.globalSpeed = Math.max(0.1, Math.min(3, speed));
    }
}

// Global audio manager instance
let audioManager;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    audioManager = new AudioManager();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioManager;
} else if (typeof window !== 'undefined') {
    window.AudioManager = AudioManager;
}