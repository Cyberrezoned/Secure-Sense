export function readLocal(key: string) {
  try {
    return window.localStorage.getItem('courses.' + key);
  } catch {
    return null;
  }
}

export function saveLocal(key: string, value: string) {
  try {
    window.localStorage.setItem('courses.' + key, value);
  } catch {
    /* Settings still apply in memory for this visit. */
  }
}

let audio: AudioContext | undefined;
export function tapSound() {
  try {
    audio ??= new AudioContext();
    void audio.resume().catch(() => {});
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.frequency.setValueAtTime(820, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      380,
      audio.currentTime + 0.035,
    );
    volume.gain.setValueAtTime(0.04, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.04);
    oscillator.connect(volume).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.045);
  } catch {
    /* Some browsers disable classroom audio entirely. */
  }
}
