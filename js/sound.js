class SoundManager {
  constructor() {
    this.correctSound = new Howl({
      src: ["./sound/correct.wav"],
      volume: 0.5,
    });
    this.wrongSound = new Howl({
      src: ["./sound/wrong.wav"],
      volume: 0.5,
    });
    this.warningSound = new Howl({
      src: ["./sound/warning.wav"],
      volume: 0.5,
    });
    this.timeUpSound = new Howl({
      src: ["./sound/timeup.wav"],
      volume: 0.5,
    });
    this.completeSound = new Howl({
      src: ["./sound/complete.wav"],
      volume: 0.5,
    });
    this.enabled = true;
  }

  playCorrect() {
    if (this.enabled) {
      this.correctSound.play();
    }
  }

  playWrong() {
    if (this.enabled) {
      this.wrongSound.play();
    }
  }
  playWarning() {
    if (this.enabled) {
      this.warningSound.play();
    }
  }
  playTimeUp() {
    if (this.enabled) {
      this.timeUpSound.play();
    }
  }
  playComplete() {
    if (this.enabled) {
      this.completeSound.play();
    }
  }
}

export const soundManager = new SoundManager();
