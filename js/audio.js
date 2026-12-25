/* ==========================================================================
   audio.js — Child-Friendly Web Audio Chimes + MP3/SpeechSynthesis Voice Engine
   Classic global namespace (window.AppAudio) for direct file:// compatibility
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_MUTE_KEY = 'ptm_audio_muted_v1';
  var audioCtx = null;
  var muted = false;
  var currentAudioEl = null;
  var activeSpeakToken = 0;

  try {
    muted = localStorage.getItem(STORAGE_MUTE_KEY) === 'true';
  } catch (e) {
    muted = false;
  }

  function ensureAudioContext() {
    if (muted) return null;
    if (!audioCtx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtx = new AudioCtx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, peakGain, slideToFreq) {
    var ctx = ensureAudioContext();
    if (!ctx) return;

    var now = ctx.currentTime + (startOffset || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    if (muted) return;
    playTone(540, 0, 0.06, 'sine', 0.08, 660);
  }

  function playLift() {
    if (muted) return;
    playTone(420, 0, 0.09, 'triangle', 0.11, 610);
  }

  function playSnapCorrect() {
    if (muted) return;
    // Warm cheerful major triad pop (C5 -> E5 -> G5)
    playTone(523.25, 0.0, 0.18, 'triangle', 0.14);
    playTone(659.25, 0.07, 0.2, 'triangle', 0.14);
    playTone(783.99, 0.14, 0.28, 'sine', 0.15);
  }

  function playWrongDrop() {
    if (muted) return;
    // Gentle muted wooden boop — never harsh or alarming
    playTone(310, 0.0, 0.12, 'sine', 0.09, 250);
    playTone(245, 0.1, 0.14, 'sine', 0.07, 215);
  }

  function playMissionComplete() {
    if (muted) return;
    // Uplifting pentatonic/major arpeggio fanfare
    var notes = [
      { f: 523.25, t: 0.0, d: 0.18 },
      { f: 659.25, t: 0.1, d: 0.18 },
      { f: 783.99, t: 0.2, d: 0.18 },
      { f: 1046.5, t: 0.32, d: 0.42 }
    ];
    notes.forEach(function (n) {
      playTone(n.f, n.t, n.d, 'triangle', 0.14);
      playTone(n.f * 2, n.t + 0.01, n.d * 0.65, 'sine', 0.04);
    });
  }

  function stopSpeech() {
    activeSpeakToken += 1;
    if (currentAudioEl) {
      try {
        currentAudioEl.pause();
        currentAudioEl.currentTime = 0;
      } catch (e) {}
      currentAudioEl = null;
    }
    if (typeof window.speechSynthesis !== 'undefined') {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function pickVoice(lang) {
    if (typeof window.speechSynthesis === 'undefined') return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    var preferred = lang === 'bm'
      ? ['ms-MY', 'ms', 'id-ID', 'id']
      : ['en-MY', 'en-SG', 'en-GB', 'en-US', 'en'];

    for (var i = 0; i < preferred.length; i++) {
      var target = preferred[i].toLowerCase();
      for (var j = 0; j < voices.length; j++) {
        var vLang = (voices[j].lang || '').toLowerCase();
        if (vLang === target || vLang.indexOf(target + '-') === 0) {
          return voices[j];
        }
      }
    }
    return null;
  }

  function fallbackSpeechSynthesis(text, lang, token, callbacks) {
    if (token !== activeSpeakToken) return;
    if (muted || !text) {
      if (callbacks && callbacks.onEnd) callbacks.onEnd();
      return;
    }

    if (typeof window.speechSynthesis === 'undefined' || typeof window.SpeechSynthesisUtterance === 'undefined') {
      if (callbacks && callbacks.onStart) callbacks.onStart();
      setTimeout(function () {
        if (token === activeSpeakToken && callbacks && callbacks.onEnd) {
          callbacks.onEnd();
        }
      }, 900);
      return;
    }

    try {
      window.speechSynthesis.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'bm' ? 'ms-MY' : 'en-MY';
      utter.rate = 0.92; // Friendly, clear pace for 6-year-olds
      utter.pitch = 1.08;

      var matchedVoice = pickVoice(lang);
      if (matchedVoice) {
        utter.voice = matchedVoice;
        utter.lang = matchedVoice.lang;
      }

      var finished = false;
      var finish = function () {
        if (finished) return;
        finished = true;
        if (token === activeSpeakToken && callbacks && callbacks.onEnd) {
          callbacks.onEnd();
        }
      };

      utter.onstart = function () {
        if (token === activeSpeakToken && callbacks && callbacks.onStart) {
          callbacks.onStart();
        }
      };
      utter.onend = finish;
      utter.onerror = finish;

      if (callbacks && callbacks.onStart) callbacks.onStart();
      window.speechSynthesis.speak(utter);

      // Safety fallback in case browser speech engine does not fire onend
      setTimeout(finish, Math.max(2500, text.length * 95));
    } catch (e) {
      if (callbacks && callbacks.onEnd) callbacks.onEnd();
    }
  }

  /**
   * Attempts to play `assets/audio/{lang}_{key}.mp3`;
   * falls back silently to window.speechSynthesis if unavailable.
   */
  function speak(key, fallbackText, lang, callbacks) {
    stopSpeech();
    var token = activeSpeakToken;
    var cb = callbacks || {};

    if (muted) {
      if (cb.onEnd) cb.onEnd();
      return;
    }

    var safeLang = lang === 'bi' ? 'bi' : 'bm';
    var audioSrc = 'assets/audio/' + safeLang + '_' + key + '.mp3';
    var audio = new Audio();
    currentAudioEl = audio;
    var fellBack = false;

    function triggerFallback() {
      if (fellBack || token !== activeSpeakToken) return;
      fellBack = true;
      if (currentAudioEl === audio) {
        currentAudioEl = null;
      }
      fallbackSpeechSynthesis(fallbackText, safeLang, token, cb);
    }

    audio.preload = 'auto';
    audio.onplaying = function () {
      if (token === activeSpeakToken && cb.onStart) {
        cb.onStart();
      }
    };
    audio.onended = function () {
      if (currentAudioEl === audio) currentAudioEl = null;
      if (token === activeSpeakToken && cb.onEnd) {
        cb.onEnd();
      }
    };
    audio.onerror = triggerFallback;
    audio.src = audioSrc;

    var playPromise;
    try {
      playPromise = audio.play();
    } catch (e) {
      triggerFallback();
      return;
    }

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(triggerFallback);
    }
  }

  function isMuted() {
    return muted;
  }

  function setMuted(val) {
    muted = Boolean(val);
    try {
      localStorage.setItem(STORAGE_MUTE_KEY, String(muted));
    } catch (e) {}
    if (muted) {
      stopSpeech();
    }
  }

  function toggleMute() {
    setMuted(!muted);
    if (!muted) {
      playClick();
    }
    return muted;
  }

  // Warm up voices list in Chrome/Edge
  if (typeof window.speechSynthesis !== 'undefined') {
    window.speechSynthesis.getVoices();
  }

  window.AppAudio = {
    isMuted: isMuted,
    setMuted: setMuted,
    toggleMute: toggleMute,
    playClick: playClick,
    playLift: playLift,
    playSnapCorrect: playSnapCorrect,
    playWrongDrop: playWrongDrop,
    playMissionComplete: playMissionComplete,
    speak: speak,
    stopSpeech: stopSpeech
  };
})();
