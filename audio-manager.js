// Gestionnaire audio avec sons synthétiques
class AudioManager {
    constructor() {
        this.audioContext = null;
        this.musicGainNode = null;
        this.sfxGainNode = null;
        this.musicVolume = 0.3;
        this.sfxVolume = 0.5;
        this.isMusicEnabled = true;
        this.isSfxEnabled = true;
        this.currentMusicOscillators = [];
        this.loadSettings();
    }

    // Initialiser le contexte audio (nécessaire après interaction utilisateur)
    init() {
        if (this.audioContext) return;
        
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Créer les nœuds de gain pour le contrôle du volume
            this.musicGainNode = this.audioContext.createGain();
            this.musicGainNode.gain.value = this.musicVolume;
            this.musicGainNode.connect(this.audioContext.destination);
            
            this.sfxGainNode = this.audioContext.createGain();
            this.sfxGainNode.gain.value = this.sfxVolume;
            this.sfxGainNode.connect(this.audioContext.destination);
            
            console.log('Audio initialisé avec succès');
        } catch (e) {
            console.error('Erreur initialisation audio:', e);
        }
    }

    // Sauvegarder les paramètres
    saveSettings() {
        localStorage.setItem('audioSettings', JSON.stringify({
            musicVolume: this.musicVolume,
            sfxVolume: this.sfxVolume,
            isMusicEnabled: this.isMusicEnabled,
            isSfxEnabled: this.isSfxEnabled
        }));
    }

    // Charger les paramètres
    loadSettings() {
        const saved = localStorage.getItem('audioSettings');
        if (saved) {
            const settings = JSON.parse(saved);
            this.musicVolume = settings.musicVolume ?? 0.3;
            this.sfxVolume = settings.sfxVolume ?? 0.5;
            this.isMusicEnabled = settings.isMusicEnabled ?? true;
            this.isSfxEnabled = settings.isSfxEnabled ?? true;
        }
    }

    // Créer un oscillateur avec enveloppe ADSR
    createTone(frequency, duration, type = 'sine', attackTime = 0.01, releaseTime = 0.1) {
        if (!this.audioContext || !this.isSfxEnabled) return;

        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = type;
            oscillator.frequency.value = frequency;
            
            oscillator.connect(gainNode);
            gainNode.connect(this.sfxGainNode);
            
            const now = Math.max(0, this.audioContext.currentTime);
            
            // Enveloppe ADSR
            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(1, now + attackTime);
            gainNode.gain.setValueAtTime(1, now + duration - releaseTime);
            gainNode.gain.linearRampToValueAtTime(0, now + duration);
            
            oscillator.start(now);
            oscillator.stop(now + duration);
            
            return oscillator;
        } catch (e) {
            console.warn('Erreur création son:', e);
            return null;
        }
    }

    // Sons d'effets
    playButtonClick() {
        if (!this.isSfxEnabled) return;
        this.createTone(800, 0.1, 'sine');
        setTimeout(() => this.createTone(1000, 0.05, 'sine'), 50);
    }

    playPositiveChoice() {
        if (!this.isSfxEnabled) return;
        // Accord joyeux ascendant
        this.createTone(523.25, 0.15, 'sine'); // C5
        setTimeout(() => this.createTone(659.25, 0.15, 'sine'), 100); // E5
        setTimeout(() => this.createTone(783.99, 0.3, 'sine'), 200); // G5
    }

    playNeutralChoice() {
        if (!this.isSfxEnabled) return;
        this.createTone(440, 0.2, 'sine');
        setTimeout(() => this.createTone(554.37, 0.2, 'sine'), 150);
    }

    playNegativeChoice() {
        if (!this.isSfxEnabled) return;
        // Accord descendant
        this.createTone(392, 0.15, 'sine'); // G4
        setTimeout(() => this.createTone(349.23, 0.15, 'sine'), 100); // F4
        setTimeout(() => this.createTone(293.66, 0.3, 'sine'), 200); // D4
    }

    playBadgeEarned() {
        if (!this.isSfxEnabled) return;
        // Fanfare de succès
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((note, i) => {
            setTimeout(() => {
                this.createTone(note, 0.15, 'sine');
            }, i * 80);
        });
        // Son de célébration
        setTimeout(() => {
            this.createTone(1318.51, 0.4, 'triangle', 0.05, 0.3);
        }, 350);
    }

    playScenarioStart() {
        if (!this.isSfxEnabled) return;
        this.createTone(440, 0.1, 'sine');
        setTimeout(() => this.createTone(554.37, 0.15, 'sine'), 80);
    }

    playPageTransition() {
        if (!this.isSfxEnabled) return;
        this.createTone(880, 0.08, 'sine', 0.01, 0.05);
        setTimeout(() => this.createTone(1174.66, 0.08, 'sine', 0.01, 0.05), 60);
    }

    playQuizCorrect() {
        if (!this.isSfxEnabled) return;
        // Ding de réussite
        this.createTone(1046.50, 0.15, 'sine'); // C6
        setTimeout(() => this.createTone(1318.51, 0.25, 'sine'), 100); // E6
    }

    playQuizIncorrect() {
        if (!this.isSfxEnabled) return;
        // Buzz d'erreur
        this.createTone(200, 0.3, 'sawtooth', 0.01, 0.1);
    }

    playCompletionFanfare() {
        if (!this.isSfxEnabled) return;
        // Grande fanfare de fin
        const melody = [
            { freq: 523.25, time: 0 },      // C5
            { freq: 659.25, time: 150 },    // E5
            { freq: 783.99, time: 300 },    // G5
            { freq: 1046.50, time: 450 },   // C6
            { freq: 1318.51, time: 600 },   // E6
            { freq: 1046.50, time: 750 }    // C6
        ];
        
        melody.forEach(note => {
            setTimeout(() => {
                this.createTone(note.freq, 0.2, 'sine');
            }, note.time);
        });
    }

    playHoverSound() {
        if (!this.isSfxEnabled) return;
        this.createTone(660, 0.05, 'sine', 0.005, 0.02);
    }

    // Musique de fond ambiante douce
    startBackgroundMusic() {
        if (!this.audioContext || !this.isMusicEnabled) return;
        
        this.stopBackgroundMusic();
        
        try {
            // Créer une ambiance douce avec plusieurs oscillateurs
            const createAmbientLayer = (freq, detune = 0) => {
                const osc = this.audioContext.createOscillator();
                const gain = this.audioContext.createGain();
                const filter = this.audioContext.createBiquadFilter();
                
                osc.type = 'sine';
                osc.frequency.value = freq;
                osc.detune.value = detune;
                
                filter.type = 'lowpass';
                filter.frequency.value = 800;
                filter.Q.value = 1;
                
                gain.gain.value = 0.05;
                
                osc.connect(filter);
                filter.connect(gain);
                gain.connect(this.musicGainNode);
                
                // Modulation LFO pour un effet flottant
                const lfo = this.audioContext.createOscillator();
                const lfoGain = this.audioContext.createGain();
                lfo.frequency.value = 0.1 + Math.random() * 0.1;
                lfoGain.gain.value = 5;
                lfo.connect(lfoGain);
                lfoGain.connect(osc.detune);
                
                const now = Math.max(0, this.audioContext.currentTime);
                osc.start(now);
                lfo.start(now);
                
                return { osc, lfo };
            };
            
            // Notes d'un accord calme (Am7)
            const chordNotes = [220, 261.63, 329.63, 392]; // A3, C4, E4, G4
            
            chordNotes.forEach((note, i) => {
                const { osc, lfo } = createAmbientLayer(note, i * 2);
                this.currentMusicOscillators.push(osc, lfo);
            });
        } catch (e) {
            console.warn('Erreur démarrage musique de fond:', e);
        }
    }

    stopBackgroundMusic() {
        if (this.currentMusicOscillators.length > 0) {
            this.currentMusicOscillators.forEach(osc => {
                try {
                    osc.stop();
                } catch (e) {
                    // Ignore si déjà arrêté
                }
            });
            this.currentMusicOscillators = [];
        }
    }

    // Contrôles de volume
    setMusicVolume(value) {
        this.musicVolume = Math.max(0, Math.min(1, value));
        if (this.musicGainNode) {
            this.musicGainNode.gain.value = this.musicVolume;
        }
        this.saveSettings();
    }

    setSfxVolume(value) {
        this.sfxVolume = Math.max(0, Math.min(1, value));
        if (this.sfxGainNode) {
            this.sfxGainNode.gain.value = this.sfxVolume;
        }
        this.saveSettings();
    }

    toggleMusic() {
        this.isMusicEnabled = !this.isMusicEnabled;
        if (this.isMusicEnabled) {
            this.startBackgroundMusic();
        } else {
            this.stopBackgroundMusic();
        }
        this.saveSettings();
    }

    toggleSfx() {
        this.isSfxEnabled = !this.isSfxEnabled;
        this.saveSettings();
    }

    // Créer l'interface de contrôle audio
    createAudioControls() {
        const controlsHTML = `
            <div id="audio-controls" class="audio-controls">
                <button id="audio-toggle" class="audio-toggle" title="Paramètres audio">
                    🔊
                </button>
                <div id="audio-panel" class="audio-panel hidden">
                    <h4>🎵 Audio</h4>
                    
                    <div class="audio-control-item">
                        <label>
                            <input type="checkbox" id="music-toggle" ${this.isMusicEnabled ? 'checked' : ''}>
                            Musique de fond
                        </label>
                        <input type="range" id="music-volume" min="0" max="100" value="${this.musicVolume * 100}" 
                               ${!this.isMusicEnabled ? 'disabled' : ''}>
                        <span id="music-volume-display">${Math.round(this.musicVolume * 100)}%</span>
                    </div>
                    
                    <div class="audio-control-item">
                        <label>
                            <input type="checkbox" id="sfx-toggle" ${this.isSfxEnabled ? 'checked' : ''}>
                            Effets sonores
                        </label>
                        <input type="range" id="sfx-volume" min="0" max="100" value="${this.sfxVolume * 100}"
                               ${!this.isSfxEnabled ? 'disabled' : ''}>
                        <span id="sfx-volume-display">${Math.round(this.sfxVolume * 100)}%</span>
                    </div>
                    
                    <button id="test-sound" class="btn-secondary" style="margin-top: 10px; width: 100%;">
                        Tester le son
                    </button>
                </div>
            </div>
        `;
        
        return controlsHTML;
    }

    // Initialiser les contrôles après insertion dans le DOM
    initializeControls() {
        const toggleBtn = document.getElementById('audio-toggle');
        const panel = document.getElementById('audio-panel');
        const musicToggle = document.getElementById('music-toggle');
        const sfxToggle = document.getElementById('sfx-toggle');
        const musicVolume = document.getElementById('music-volume');
        const sfxVolume = document.getElementById('sfx-volume');
        const testSound = document.getElementById('test-sound');
        
        if (!toggleBtn) return;
        
        // Toggle du panneau
        toggleBtn.addEventListener('click', () => {
            panel.classList.toggle('hidden');
            this.playButtonClick();
        });
        
        // Toggle musique
        musicToggle.addEventListener('change', () => {
            this.toggleMusic();
            musicVolume.disabled = !this.isMusicEnabled;
            this.playButtonClick();
        });
        
        // Toggle SFX
        sfxToggle.addEventListener('change', () => {
            this.toggleSfx();
            sfxVolume.disabled = !this.isSfxEnabled;
            this.playButtonClick();
        });
        
        // Volume musique
        musicVolume.addEventListener('input', (e) => {
            const value = e.target.value / 100;
            this.setMusicVolume(value);
            document.getElementById('music-volume-display').textContent = `${Math.round(value * 100)}%`;
        });
        
        // Volume SFX
        sfxVolume.addEventListener('input', (e) => {
            const value = e.target.value / 100;
            this.setSfxVolume(value);
            document.getElementById('sfx-volume-display').textContent = `${Math.round(value * 100)}%`;
        });
        
        // Bouton test
        testSound.addEventListener('click', () => {
            this.playBadgeEarned();
        });
        
        // Fermer le panneau en cliquant ailleurs
        document.addEventListener('click', (e) => {
            if (!e.target.closest('#audio-controls')) {
                panel.classList.add('hidden');
            }
        });
    }
}

// Instance globale
const audioManager = new AudioManager();

// Initialiser l'audio dès la première interaction
document.addEventListener('click', function initAudio() {
    audioManager.init();
    audioManager.startBackgroundMusic();
    document.removeEventListener('click', initAudio);
}, { once: true });
