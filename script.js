// ==========================================================
// Royal Wedding Portfolio & Invitation Scripts
// Ashwin Raj & Vishnupriya
// Wedding:   Wednesday, 20 January 2027 (1202 Makaram 6) | 10:30 AM - 11:00 AM
// Reception: Thursday, 21 January 2027 | 5:30 PM - 9:00 PM
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initPetalAnimation();
  initScrollReveal();
  initWeddingMelody();
  initRsvpForm();
  initShareAction();
});

// ----------------------------------------------------------
// 1. Live Countdown Timer
//    Counts down to Wedding Muhurtham (20 Jan 2027, 10:30 AM IST),
//    then to Reception (21 Jan 2027, 5:30 PM IST).
// ----------------------------------------------------------
function initCountdown() {
  const weddingTime = new Date("2027-01-20T10:30:00+05:30").getTime();
  const receptionTime = new Date("2027-01-21T17:30:00+05:30").getTime();

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const labelEl = document.getElementById("countdownTargetLabel");

  function setClock(distance) {
    if (distance <= 0) {
      if (daysEl) daysEl.innerText = "00";
      if (hoursEl) hoursEl.innerText = "00";
      if (minutesEl) minutesEl.innerText = "00";
      if (secondsEl) secondsEl.innerText = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.innerText = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.innerText = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.innerText = String(seconds).padStart(2, "0");
  }

  function update() {
    const now = Date.now();
    if (now < weddingTime) {
      setClock(weddingTime - now);
      if (labelEl) {
        labelEl.innerText = "Until the Auspicious Muhurtham • 20 January 2027, 10:30 AM IST";
      }
    } else if (now < receptionTime) {
      setClock(receptionTime - now);
      if (labelEl) {
        labelEl.innerText = "Married! Counting Down to the Wedding Reception • 21 January 2027, 5:30 PM IST";
      }
    } else {
      setClock(0);
      if (labelEl) {
        labelEl.innerText = "Celebrating a Lifetime of Love & Togetherness • Thank You for Your Blessings";
      }
    }
  }

  update();
  setInterval(update, 1000);
}

// ----------------------------------------------------------
// 2. Gentle Jasmine, Gold & Marigold Floating Petals
// ----------------------------------------------------------
function initPetalAnimation() {
  const canvas = document.getElementById("petalCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petalColors = [
    "rgba(212, 175, 55, 0.42)",   // Gold shimmer
    "rgba(255, 250, 240, 0.65)",  // Kerala jasmine ivory
    "rgba(232, 165, 112, 0.36)",  // Warm marigold peach
    "rgba(150, 36, 58, 0.28)"     // Royal rose crimson
  ];

  const totalPetals = window.innerWidth < 768 ? 16 : 26;
  const petals = [];

  for (let i = 0; i < totalPetals; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 7 + 5,
      speedY: Math.random() * 0.85 + 0.4,
      speedX: Math.random() * 0.6 - 0.3,
      angle: Math.random() * 360,
      spin: Math.random() * 1.1 - 0.55,
      swayOffset: Math.random() * Math.PI * 2,
      color: petalColors[Math.floor(Math.random() * petalColors.length)]
    });
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += Math.sin(p.y * 0.012 + p.swayOffset) * 0.55 + p.speedX;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      drawPetal(p);
    }
    requestAnimationFrame(animate);
  }

  animate();
}

// ----------------------------------------------------------
// 3. Elegant Scroll-Reveal Animations
// ----------------------------------------------------------
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
}

// ----------------------------------------------------------
// 4. Wedding Background Music — Official YouTube IFrame API
//    Track: https://youtu.be/ddhP9b0vy4E
//    Attempts automatic unmuted playback on page load.
//    If browser autoplay policy blocks sound until first tap,
//    pre-buffers muted and unmutes immediately on first interaction.
//    Gracefully falls back to built-in Raga Mohanam instrumental
//    if offline or if embedding is blocked.
// ----------------------------------------------------------
function initWeddingMelody() {
  const YOUTUBE_VIDEO_ID = "ddhP9b0vy4E";
  const musicToggle = document.getElementById("musicToggle");
  const musicHint = document.getElementById("musicHint");
  const musicStatusLabel = document.getElementById("musicStatusLabel");
  const ytHost = document.getElementById("ytMusicHost");

  if (!musicToggle) return;

  if (!ytHost) {
    initFallbackSynthMelody();
    return;
  }

  let player = null;
  let playerReady = false;
  let userPaused = false;
  let isUnmutedPlaying = false;
  let unlockAttached = false;
  let fallbackActivated = false;
  let apiTimeout = null;

  function updateUI(state) {
    // state: "playing" | "awaiting" | "paused"
    musicToggle.classList.toggle("playing", state === "playing");
    musicToggle.setAttribute("aria-pressed", state === "playing" ? "true" : "false");

    if (musicStatusLabel) {
      if (state === "playing") musicStatusLabel.innerText = "Wedding Song Playing";
      else if (state === "awaiting") musicStatusLabel.innerText = "Tap to Play Wedding Song";
      else musicStatusLabel.innerText = "Play Wedding Song";
    }

    if (musicHint) {
      musicHint.classList.toggle("visible", state === "awaiting");
    }
  }

  function detachUnlockListeners() {
    if (!unlockAttached) return;
    unlockAttached = false;
    ["pointerdown", "click", "touchstart", "keydown"].forEach((evt) => {
      window.removeEventListener(evt, onFirstUserGesture);
    });
  }

  function attachUnlockListeners() {
    if (unlockAttached || fallbackActivated) return;
    unlockAttached = true;
    ["pointerdown", "click", "touchstart", "keydown"].forEach((evt) => {
      window.addEventListener(evt, onFirstUserGesture, { passive: true });
    });
  }

  function playUnmuted() {
    if (!player || !playerReady || fallbackActivated) return;
    try {
      player.unMute();
      player.setVolume(85);
      player.playVideo();
    } catch (e) {}
  }

  function onFirstUserGesture() {
    if (fallbackActivated || userPaused) {
      detachUnlockListeners();
      return;
    }
    if (!playerReady) return;
    playUnmuted();
    isUnmutedPlaying = true;
    updateUI("playing");
    detachUnlockListeners();
  }

  function activateFallback(reason) {
    if (fallbackActivated) return;
    fallbackActivated = true;
    if (apiTimeout) {
      clearTimeout(apiTimeout);
      apiTimeout = null;
    }
    detachUnlockListeners();
    console.warn("YouTube wedding track unavailable (" + reason + "); switching to built-in instrumental.");
    try {
      if (player && typeof player.destroy === "function") {
        player.destroy();
      }
    } catch (e) {}
    initFallbackSynthMelody();
  }

  // Controls (ignored once fallback owns listeners)
  musicToggle.addEventListener("click", (e) => {
    if (fallbackActivated) return;
    e.stopPropagation();
    if (!playerReady) {
      userPaused = false;
      updateUI("awaiting");
      return;
    }
    if (isUnmutedPlaying) {
      userPaused = true;
      isUnmutedPlaying = false;
      try { player.pauseVideo(); } catch (err) {}
      updateUI("paused");
    } else {
      userPaused = false;
      playUnmuted();
      isUnmutedPlaying = true;
      updateUI("playing");
      detachUnlockListeners();
    }
  });

  if (musicHint) {
    musicHint.addEventListener("click", (e) => {
      if (fallbackActivated) return;
      e.stopPropagation();
      userPaused = false;
      playUnmuted();
      if (playerReady) {
        isUnmutedPlaying = true;
        updateUI("playing");
        detachUnlockListeners();
      }
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (fallbackActivated || !playerReady || userPaused) return;
    try {
      if (document.hidden && isUnmutedPlaying) {
        player.pauseVideo();
      } else if (!document.hidden && isUnmutedPlaying) {
        player.unMute();
        player.playVideo();
      }
    } catch (e) {}
  });

  function createYouTubePlayer() {
    if (fallbackActivated || !window.YT || !window.YT.Player) return;
    if (apiTimeout) {
      clearTimeout(apiTimeout);
      apiTimeout = null;
    }

    const playerVars = {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      playlist: YOUTUBE_VIDEO_ID,
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
      enablejsapi: 1
    };

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      playerVars.origin = window.location.origin;
    }

    player = new window.YT.Player("ytMusicHost", {
      width: "200",
      height: "200",
      videoId: YOUTUBE_VIDEO_ID,
      playerVars,
      events: {
        onReady: () => {
          playerReady = true;
          // Attempt immediate unmuted autoplay on page load
          playUnmuted();

          // Verify whether the browser allowed unmuted autoplay
          setTimeout(() => {
            if (fallbackActivated || userPaused || isUnmutedPlaying || !player) return;
            try {
              const state = player.getPlayerState();
              const muted = player.isMuted();
              if (state === window.YT.PlayerState.PLAYING && !muted) {
                isUnmutedPlaying = true;
                updateUI("playing");
                detachUnlockListeners();
              } else if (state !== window.YT.PlayerState.BUFFERING) {
                // Pre-buffer muted so the song starts instantly on first tap
                player.mute();
                player.playVideo();
                isUnmutedPlaying = false;
                updateUI("awaiting");
                attachUnlockListeners();
              } else {
                updateUI("awaiting");
                attachUnlockListeners();
              }
            } catch (e) {
              updateUI("awaiting");
              attachUnlockListeners();
            }
          }, 900);
        },
        onStateChange: (event) => {
          if (fallbackActivated || !window.YT) return;
          if (event.data === window.YT.PlayerState.ENDED) {
            try {
              player.seekTo(0);
              player.playVideo();
            } catch (e) {}
          } else if (event.data === window.YT.PlayerState.PLAYING) {
            try {
              if (!player.isMuted() && !userPaused) {
                isUnmutedPlaying = true;
                updateUI("playing");
                detachUnlockListeners();
              }
            } catch (e) {}
          } else if (event.data === window.YT.PlayerState.PAUSED && userPaused) {
            isUnmutedPlaying = false;
            updateUI("paused");
          }
        },
        onError: (event) => {
          activateFallback("YouTube error code " + event.data);
        }
      }
    });
  }

  updateUI("awaiting");
  attachUnlockListeners();

  // If API takes too long (offline or blocked), fall back gracefully
  apiTimeout = setTimeout(() => {
    if (!playerReady) {
      activateFallback("YouTube API timeout");
    }
  }, 8500);

  if (window.YT && window.YT.Player) {
    createYouTubePlayer();
  } else {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === "function") prevCallback();
      createYouTubePlayer();
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    tag.onerror = () => activateFallback("YouTube API script blocked");
    document.head.appendChild(tag);
  }
}

// ----------------------------------------------------------
// 4b. Fallback Composed Royal Wedding Melody (Web Audio API)
//     Raga Mohanam (D Major Pentatonic: D E F# A B)
//     Only used automatically if YouTube embedding is unavailable.
// ----------------------------------------------------------
function initFallbackSynthMelody() {
  const musicToggle = document.getElementById("musicToggle");
  const musicHint = document.getElementById("musicHint");
  const musicStatusLabel = document.getElementById("musicStatusLabel");

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx || !musicToggle) return;

  let ctx = null;
  let masterGain = null;
  let dryGain = null;
  let wetGain = null;
  let isPlaying = false;
  let userPaused = false;
  let schedulerTimer = null;
  let stepIndex = 0;
  let nextBeatTime = 0;
  let breathNoiseBuffer = null;
  let droneNodes = null;
  let unlockListenersAttached = false;

  // Tempo: 72 BPM -> 0.833s per beat (serene, royal morning pacing)
  const BEAT_SEC = 60 / 72;
  const LOOKAHEAD_MS = 120;
  const SCHEDULE_AHEAD_SEC = 0.45;
  const TARGET_VOLUME = 0.72;

  // Frequencies (Hz) — D Major / Raga Mohanam
  const N = {
    D2: 73.42,
    G2: 98.0,
    A2: 110.0,
    B2: 123.47,
    D3: 146.83,
    E3: 164.81,
    Fs3: 185.0,
    G3: 196.0,
    A3: 220.0,
    B3: 246.94,
    Cs4: 277.18,
    D4: 293.66,
    E4: 329.63,
    Fs4: 369.99,
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    Cs5: 554.37,
    D5: 587.33,
    E5: 659.25,
    Fs5: 739.99,
    G5: 783.99,
    A5: 880.0,
    B5: 987.77,
    D6: 1174.66,
    Fs6: 1479.98
  };

  // 4-bar chord cycle (8 beats per chord = 32 beats per phrase)
  const CHORD_PROGRESSION = [
    [N.D3, N.A3, N.E4, N.Fs4],  // Dmaj9
    [N.B2, N.Fs3, N.A3, N.D4],  // Bm7
    [N.G2, N.D3, N.Fs3, N.B3],  // Gmaj7
    [N.A2, N.E3, N.A3, N.D4]    // A6sus4
  ];

  // Delicate harp / veena arpeggio pattern per chord (in 8th notes = 0.5 beat)
  const ARPEGGIO_PATTERNS = [
    [N.D4, N.Fs4, N.A4, N.E5, N.A4, N.Fs4, N.D5, N.A4],
    [N.B3, N.D4, N.Fs4, N.A4, N.D5, N.A4, N.Fs4, N.D4],
    [N.G3, N.B3, N.D4, N.Fs4, N.A4, N.Fs4, N.D4, N.B3],
    [N.A3, N.D4, N.E4, N.A4, N.B4, N.A4, N.E4, N.D4]
  ];

  // 64-beat lyrical Bansuri melody (two rich sections: Pallavi & Anupallavi)
  // Format: [beatOffset, noteFreq, durationBeats, prevSlideFreqOrNull]
  const FLUTE_MELODY = [
    // --- Phrase 1 (Pallavi A: tender welcoming opening) ---
    [0, N.A4, 1.8, N.Fs4],
    [2, N.Fs4, 1.2, null],
    [3.5, N.E4, 1.5, N.Fs4],
    [5, N.D4, 2.5, null],

    [8, N.Fs4, 1.5, N.E4],
    [9.5, N.A4, 1.5, null],
    [11, N.B4, 1.8, N.A4],
    [13, N.A4, 2.4, null],

    [16, N.D5, 2.2, N.B4],
    [18.5, N.B4, 1.2, null],
    [20, N.A4, 1.5, N.B4],
    [21.5, N.Fs4, 2.0, null],

    [24, N.E4, 1.5, null],
    [25.5, N.Fs4, 1.2, null],
    [27, N.A4, 2.0, N.Fs4],
    [29.2, N.E4, 2.2, null],

    // --- Phrase 2 (Anupallavi: soaring auspicious celebration) ---
    [32, N.Fs5, 2.0, N.D5],
    [34.2, N.E5, 1.2, null],
    [35.5, N.D5, 1.5, N.E5],
    [37, N.B4, 2.4, null],

    [40, N.D5, 1.5, N.B4],
    [41.5, N.E5, 1.5, null],
    [43, N.Fs5, 2.0, N.E5],
    [45, N.A5, 2.4, N.Fs5],

    [48, N.Fs5, 1.8, null],
    [50, N.E5, 1.2, N.Fs5],
    [51.5, N.D5, 1.5, null],
    [53, N.B4, 2.2, N.D5],

    [56, N.A4, 1.6, N.B4],
    [57.8, N.Fs4, 1.2, null],
    [59, N.E4, 1.5, null],
    [60.5, N.D4, 3.0, N.E4]
  ];

  function buildAudioGraph() {
    if (ctx) return;
    ctx = new AudioCtx();

    // Gentle compressor so peaks stay silky smooth
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 24;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.25;

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    dryGain = ctx.createGain();
    dryGain.gain.value = 0.72;

    wetGain = ctx.createGain();
    wetGain.gain.value = 0.48;

    const reverb = ctx.createConvolver();
    reverb.buffer = createWarmHallImpulse(ctx, 2.8, 2.4);

    const reverbTone = ctx.createBiquadFilter();
    reverbTone.type = "lowpass";
    reverbTone.frequency.value = 3400;

    dryGain.connect(compressor);
    wetGain.connect(reverb);
    reverb.connect(reverbTone);
    reverbTone.connect(compressor);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    breathNoiseBuffer = createSoftNoiseBuffer(ctx, 1.2);
  }

  function createWarmHallImpulse(audioCtx, duration, decay) {
    const sampleRate = audioCtx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = audioCtx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decay);
        const white = (Math.random() * 2 - 1) * env;
        // Soft low-pass smoothing for warm acoustic decay
        prev = prev * 0.52 + white * 0.48;
        data[i] = prev;
      }
    }
    return impulse;
  }

  function createSoftNoiseBuffer(audioCtx, duration) {
    const length = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  // Delicate Tanpura-style Shruti drone (Sa = D3, Pa = A3)
  function startDrone() {
    if (droneNodes || !ctx) return;

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.0001;
    droneGain.gain.exponentialRampToValueAtTime(0.048, ctx.currentTime + 2.0);

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 460;
    droneFilter.Q.value = 2.0;

    // Very slow shimmering filter movement
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 130;
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    lfo.start();

    const oscs = [];
    const droneFreqs = [
      { freq: N.D3, type: "sawtooth", detune: -3, amp: 0.35 },
      { freq: N.D3, type: "triangle", detune: 3, amp: 0.55 },
      { freq: N.A3, type: "triangle", detune: 1.5, amp: 0.38 },
      { freq: N.D2, type: "sine", detune: 0, amp: 0.42 }
    ];

    droneFreqs.forEach((cfg) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = cfg.type;
      osc.frequency.value = cfg.freq;
      osc.detune.value = cfg.detune;
      g.gain.value = cfg.amp;
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
      oscs.push(osc);
    });

    droneFilter.connect(droneGain);
    droneGain.connect(dryGain);
    droneGain.connect(wetGain);

    droneNodes = { oscs, lfo, droneGain };
  }

  function stopDrone() {
    if (!droneNodes || !ctx) return;
    const now = ctx.currentTime;
    try {
      droneNodes.droneGain.gain.cancelScheduledValues(now);
      droneNodes.droneGain.gain.setTargetAtTime(0.0001, now, 0.25);
    } catch (e) { }
    const refs = droneNodes;
    droneNodes = null;
    setTimeout(() => {
      try {
        refs.oscs.forEach((o) => o.stop());
        refs.lfo.stop();
      } catch (e) { }
    }, 900);
  }

  // Warm Ambient String Pad Chord
  function playPadChord(freqs, time, durationSec) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 620;
    filter.Q.value = 0.8;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.068, time + durationSec * 0.26);
    env.gain.setValueAtTime(0.062, time + durationSec * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, time + durationSec + 1.4);

    filter.connect(env);
    env.connect(wetGain);
    env.connect(dryGain);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(f, time);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4.5 : 4.5, time);
      const vg = ctx.createGain();
      vg.gain.value = 1 / freqs.length;
      osc.connect(vg);
      vg.connect(filter);
      osc.start(time);
      osc.stop(time + durationSec + 1.6);
    });
  }

  // Delicate Harp / Veena Plucked Note
  function playHarpPluck(freq, time, panVal = 0, level = 0.08) {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, time);
    osc2.frequency.setValueAtTime(freq * 2, time);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.24;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(freq * 6, 4800), time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 380), time + 1.3);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(level, time + 0.014);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 2.1);

    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panner) panner.pan.setValueAtTime(panVal, time);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);

    if (panner) {
      env.connect(panner);
      panner.connect(dryGain);
      panner.connect(wetGain);
    } else {
      env.connect(dryGain);
      env.connect(wetGain);
    }

    osc1.start(time);
    osc2.start(time);
    osc1.stop(time + 2.25);
    osc2.stop(time + 2.25);
  }

  // Expressive Bamboo Flute (Bansuri) Note with Meend & Vibrato
  function playFluteNote(freq, time, durationSec, slideFrom = null) {
    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    fundamental.type = "sine";
    overtone.type = "triangle";

    const startFreq = slideFrom ? slideFrom : freq;
    fundamental.frequency.setValueAtTime(startFreq, time);
    overtone.frequency.setValueAtTime(startFreq * 2, time);

    if (slideFrom) {
      const slideDur = Math.min(0.18, durationSec * 0.28);
      fundamental.frequency.exponentialRampToValueAtTime(freq, time + slideDur);
      overtone.frequency.exponentialRampToValueAtTime(freq * 2, time + slideDur);
    }

    // Gentle delayed vibrato on sustained notes
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    vibrato.frequency.value = 5.1;
    vibratoGain.gain.setValueAtTime(0.0, time);
    vibratoGain.gain.linearRampToValueAtTime(freq * 0.0085, time + Math.min(0.38, durationSec * 0.45));
    vibrato.connect(vibratoGain);
    vibratoGain.connect(fundamental.frequency);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.09;

    // Soft breathy air puff for authentic bamboo realism
    const breathSrc = ctx.createBufferSource();
    breathSrc.buffer = breathNoiseBuffer;
    const breathFilter = ctx.createBiquadFilter();
    breathFilter.type = "bandpass";
    breathFilter.frequency.setValueAtTime(freq * 2.1, time);
    breathFilter.Q.value = 3.0;
    const breathEnv = ctx.createGain();
    breathEnv.gain.setValueAtTime(0.0001, time);
    breathEnv.gain.linearRampToValueAtTime(0.022, time + 0.055);
    breathEnv.gain.exponentialRampToValueAtTime(0.0001, time + Math.min(0.28, durationSec * 0.55));

    // Main flute envelope
    const fluteFilter = ctx.createBiquadFilter();
    fluteFilter.type = "lowpass";
    fluteFilter.frequency.value = 2600;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.155, time + Math.min(0.14, durationSec * 0.25));
    env.gain.setValueAtTime(0.135, time + Math.max(0.15, durationSec * 0.68));
    env.gain.exponentialRampToValueAtTime(0.0001, time + durationSec + 0.45);

    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panner) panner.pan.setValueAtTime(0.06, time);

    fundamental.connect(fluteFilter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(fluteFilter);
    breathSrc.connect(breathFilter);
    breathFilter.connect(breathEnv);
    breathEnv.connect(fluteFilter);

    fluteFilter.connect(env);
    if (panner) {
      env.connect(panner);
      panner.connect(dryGain);
      panner.connect(wetGain);
    } else {
      env.connect(dryGain);
      env.connect(wetGain);
    }

    vibrato.start(time);
    fundamental.start(time);
    overtone.start(time);
    breathSrc.start(time);

    const stopAt = time + durationSec + 0.55;
    vibrato.stop(stopAt);
    fundamental.stop(stopAt);
    overtone.stop(stopAt);
    breathSrc.stop(Math.min(stopAt, time + 1.1));
  }

  // Soft Golden Temple Chime Accent
  function playChime(freq, time, level = 0.032) {
    const partials = [
      { mult: 1.0, amp: 1.0, decay: 3.0 },
      { mult: 2.0, amp: 0.35, decay: 2.1 },
      { mult: 3.02, amp: 0.16, decay: 1.4 }
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * p.mult, time);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, time);
      env.gain.linearRampToValueAtTime(level * p.amp, time + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, time + p.decay);
      osc.connect(env);
      env.connect(wetGain);
      osc.start(time);
      osc.stop(time + p.decay + 0.1);
    });
  }

  function scheduleHalfBeat(halfBeatNum, time) {
    const phraseHalfBeat = halfBeatNum % 128; // 64 beats = 128 half-beats
    const chordCycleIndex = Math.floor((phraseHalfBeat % 64) / 16); // every 8 beats (16 half-beats)
    const posInChord = phraseHalfBeat % 16;

    // 1. Warm string pad on chord change
    if (posInChord === 0) {
      playPadChord(CHORD_PROGRESSION[chordCycleIndex], time, BEAT_SEC * 8);
    }

    // 2. Soft sparkling harp / veena arpeggios
    const arp = ARPEGGIO_PATTERNS[chordCycleIndex];
    if (posInChord % 2 === 0 || posInChord === 7 || posInChord === 15) {
      const note = arp[posInChord % arp.length];
      const pan = ((posInChord % 8) / 7) * 0.68 - 0.34;
      playHarpPluck(note, time, pan, posInChord === 0 ? 0.088 : 0.052);
    }

    // 3. Expressive Bansuri melody
    const currentBeat = phraseHalfBeat / 2;
    for (let i = 0; i < FLUTE_MELODY.length; i++) {
      const [bOff, freq, durBeats, slideFrom] = FLUTE_MELODY[i];
      if (Math.abs(bOff - currentBeat) < 0.01) {
        playFluteNote(freq, time, durBeats * BEAT_SEC, slideFrom);
      }
    }

    // 4. Subtle auspicious golden chime on phrase openings
    if (phraseHalfBeat === 0) {
      playChime(N.A5, time, 0.036);
      playChime(N.D6, time + 0.28, 0.022);
    } else if (phraseHalfBeat === 64) {
      playChime(N.Fs6, time, 0.022);
      playChime(N.A5, time + 0.32, 0.026);
    }
  }

  function runScheduler() {
    if (!ctx || !isPlaying) return;
    const halfBeatSec = BEAT_SEC / 2;
    while (nextBeatTime < ctx.currentTime + SCHEDULE_AHEAD_SEC) {
      scheduleHalfBeat(stepIndex, nextBeatTime);
      nextBeatTime += halfBeatSec;
      stepIndex++;
    }
  }

  function updateUI(state) {
    // state: "playing" | "awaiting" | "paused"
    musicToggle.classList.toggle("playing", state === "playing");
    musicToggle.setAttribute("aria-pressed", state === "playing" ? "true" : "false");

    if (musicStatusLabel) {
      if (state === "playing") musicStatusLabel.innerText = "Wedding Melody Playing";
      else if (state === "awaiting") musicStatusLabel.innerText = "Tap for Wedding Melody";
      else musicStatusLabel.innerText = "Play Wedding Melody";
    }

    if (musicHint) {
      if (state === "awaiting") {
        musicHint.classList.add("visible");
      } else {
        musicHint.classList.remove("visible");
      }
    }
  }

  function beginPlayback() {
    buildAudioGraph();
    if (!ctx) return Promise.resolve(false);

    return ctx.resume().then(() => {
      if (ctx.state !== "running") {
        return false;
      }
      if (!isPlaying) {
        isPlaying = true;
        startDrone();
        const now = ctx.currentTime;
        nextBeatTime = now + 0.08;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
        masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + 1.25);

        if (schedulerTimer) clearInterval(schedulerTimer);
        schedulerTimer = setInterval(runScheduler, LOOKAHEAD_MS);
        runScheduler();
      }
      detachUnlockListeners();
      updateUI("playing");
      return true;
    }).catch(() => false);
  }

  function pausePlayback() {
    if (!ctx || !isPlaying) {
      updateUI("paused");
      return;
    }
    isPlaying = false;
    if (schedulerTimer) {
      clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
    const now = ctx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    stopDrone();
    updateUI("paused");
  }

  function onFirstUserGesture() {
    if (userPaused || isPlaying) {
      detachUnlockListeners();
      return;
    }
    beginPlayback();
  }

  function attachUnlockListeners() {
    if (unlockListenersAttached) return;
    unlockListenersAttached = true;
    const events = ["pointerdown", "click", "touchstart", "keydown"];
    events.forEach((evt) => {
      window.addEventListener(evt, onFirstUserGesture, { passive: true });
    });
  }

  function detachUnlockListeners() {
    if (!unlockListenersAttached) return;
    unlockListenersAttached = false;
    const events = ["pointerdown", "click", "touchstart", "keydown"];
    events.forEach((evt) => {
      window.removeEventListener(evt, onFirstUserGesture);
    });
  }

  // Toggle button click
  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) {
      userPaused = true;
      pausePlayback();
    } else {
      userPaused = false;
      beginPlayback();
    }
  });

  // Also allow clicking the floating hint pill directly
  if (musicHint) {
    musicHint.addEventListener("click", (e) => {
      e.stopPropagation();
      userPaused = false;
      beginPlayback();
    });
  }

  // Respect tab visibility smoothly (prevent weird audio catch-up)
  document.addEventListener("visibilitychange", () => {
    if (!ctx || userPaused) return;
    if (document.hidden && isPlaying) {
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2);
    } else if (!document.hidden && isPlaying) {
      nextBeatTime = ctx.currentTime + 0.1;
      masterGain.gain.setTargetAtTime(TARGET_VOLUME, ctx.currentTime, 0.35);
    }
  });

  // Attempt automatic playback on page load
  updateUI("awaiting");
  beginPlayback().then((started) => {
    if (!started && !userPaused) {
      attachUnlockListeners();
      updateUI("awaiting");
    }
  });

  // Retry once on full window load if still suspended
  window.addEventListener("load", () => {
    if (!isPlaying && !userPaused) {
      beginPlayback().then((started) => {
        if (!started && !userPaused) {
          attachUnlockListeners();
          updateUI("awaiting");
        }
      });
    }
  });
}

// ----------------------------------------------------------
// 5. RSVP & Wishes Handling (with Event Choice & Local Wishes)
// ----------------------------------------------------------
function initRsvpForm() {
  const form = document.getElementById("rsvpForm");
  const successBanner = document.getElementById("rsvpSuccessMsg");
  const sendAnotherBtn = document.getElementById("sendAnotherBtn");
  const wishesList = document.getElementById("wishesList");
  const countBadge = document.getElementById("savedWishesCountBadge");
  const STORAGE_KEY = "ashwin_vishnupriya_wishes_2027";

  function loadWishes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function renderWishes() {
    const saved = loadWishes();
    if (countBadge) {
      if (saved.length > 0) {
        countBadge.innerText = saved.length;
        countBadge.style.display = "inline-flex";
      } else {
        countBadge.style.display = "none";
      }
    }

    if (!wishesList) return;
    const wrap = wishesList.closest(".wishes-wall-wrap");
    if (!saved.length) {
      wishesList.innerHTML = "";
      wrap?.classList.remove("has-wishes");
      return;
    }

    wishesList.innerHTML = "";
    saved.slice(0, 6).forEach((entry) => {
      const card = document.createElement("div");
      card.className = "wish-note";
      const safeName = escapeHtml(entry.name);
      const safeEvent = escapeHtml(entry.event);
      const safeMsg = escapeHtml(entry.blessing || "Wishing Ashwin Raj & Vishnupriya a lifetime of love and happiness!");
      card.innerHTML = `
        <p class="wish-text">“${safeMsg}”</p>
        <div class="wish-meta">
          <strong>${safeName}</strong>
          <span>${safeEvent}</span>
        </div>
      `;
      wishesList.appendChild(card);
    });
    wrap?.classList.add("has-wishes");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  renderWishes();

  // Sync live if another tab adds or deletes wishes
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) renderWishes();
  });

  if (sendAnotherBtn && form && successBanner) {
    sendAnotherBtn.addEventListener("click", () => {
      form.reset();
      successBanner.style.display = "none";
      form.style.display = "block";
    });
  }

  if (!form) return;

  const WHATSAPP_NUMBER = "918129470061";
  const whatsappResendLink = document.getElementById("whatsappResendLink");

  function buildWhatsappUrl({ name, count, event, blessing }) {
    const lines = [
      "✨ *Wedding & Reception RSVP / Wishes* ✨",
      "*Ashwin Raj & Vishnupriya*",
      "",
      `👤 *Name:* ${name}`,
      `👥 *Guests:* ${count}`,
      `📅 *Attending:* ${event}`
    ];
    if (blessing) {
      lines.push("", `💐 *Blessings & Wishes:*`, blessing);
    } else {
      lines.push("", "💐 Wishing Ashwin Raj & Vishnupriya a lifetime of love, joy, and happiness!");
    }
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = document.getElementById("guestName").value.trim();
    const guestCount = document.getElementById("guestCount").value;
    const guestEvent = document.getElementById("guestEvent").value;
    const guestBlessing = document.getElementById("guestBlessing").value.trim();

    if (!guestName) return;

    const now = Date.now();
    const guestNumber = parseInt(guestCount, 10) || 1;
    const entry = {
      id: `wish_${now}_${Math.random().toString(36).slice(2, 8)}`,
      name: guestName,
      count: guestCount,
      guestNumber,
      event: guestEvent,
      blessing: guestBlessing,
      timestamp: now
    };

    const saved = loadWishes();
    saved.unshift(entry);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (err) { }

    renderWishes();

    const whatsappUrl = buildWhatsappUrl(entry);

    if (whatsappResendLink) {
      whatsappResendLink.href = whatsappUrl;
    }

    form.style.display = "none";
    if (successBanner) {
      successBanner.style.display = "block";
      const h4 = successBanner.querySelector("h4");
      const p = successBanner.querySelector("p");
      if (h4 && guestName) {
        h4.innerText = `Thank you, ${guestName}!`;
      }
      if (p) {
        p.innerText = `Your RSVP & blessing has been saved (${guestEvent} • ${guestCount}). Opening WhatsApp to send directly to +91 8129470061 — tap the green button below if it didn't open automatically.`;
      }
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// ----------------------------------------------------------
// 6. Share Wedding & Reception Details Action
// ----------------------------------------------------------
function initShareAction() {
  const shareBtn = document.getElementById("copyShareBtn");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", () => {
    const textToShare = [
      "✨ Wedding & Reception Invitation ✨",
      "Mr. Rajagopalan. C & Mrs. Geetha. M cordially invite you with family to the Wedding & Reception of their son",
      "",
      "💍 Ashwin Raj & Vishnupriya",
      "",
      "📅 WEDDING (Muhurtham): Wednesday, 20 January 2027 (1202 Makaram 6)",
      "🕙 Time: 10:30 AM to 11:00 AM",
      "📍 Venue: Wasava Cliff House, Burnacherry, Beside DSC Office, Baby Beach Road, Kannur",
      "🗺️ Maps: https://maps.app.goo.gl/uirdiD36Dv3mByYH8",
      "",
      "🎉 WEDDING RECEPTION: Thursday, 21 January 2027",
      "🕠 Time: 5:30 PM to 9:00 PM",
      "📍 Venue: Sreevalsam Auditorium, Payyanur",
      "🗺️ Maps: https://www.google.com/maps/search/?api=1&query=Sreevalsam+Auditorium+Payyanur+Kannur+Kerala",
      "",
      "📞 Contact: 8129382592",
      "Your blessings are our greatest gift!"
    ].join("\n");

    if (navigator.share) {
      navigator.share({
        title: "Wedding & Reception | Ashwin Raj & Vishnupriya",
        text: textToShare,
        url: window.location.href
      }).catch(() => { });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(textToShare).then(() => {
        const originalText = shareBtn.innerHTML;
        shareBtn.innerHTML = `<i class="fa-solid fa-check"></i> Invitation Copied!`;
        setTimeout(() => {
          shareBtn.innerHTML = originalText;
        }, 2600);
      });
    }
  });
}
