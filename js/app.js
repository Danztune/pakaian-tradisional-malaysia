/* ==========================================================================
   app.js — Core State, Bilingual Engine, Pointer Drag-and-Drop & Sticker Book
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_STICKERS_KEY = 'ptm_unlocked_stickers_v1';
  var STORAGE_SKIN_KEY = 'ptm_skin_tone_v1';
  var STORAGE_LANG_KEY = 'ptm_language_v1';

  var Data = window.AppData;
  var Assets = window.AppAssets;
  var AudioEngine = window.AppAudio;

  // -------------------- Application State --------------------
  var state = {
    screen: 'start', // 'start' | 'game' | 'stickers'
    lang: 'bm',      // Default to BM (Bahasa Melayu)
    skinToneId: 'medium',
    missionIndex: 0,
    unlockedStickers: {}, // { baju_melayu: true, ... }
    trayPieces: [],       // Current mission's required + same-gender distractors
    wornPieces: {},       // { pieceId: true }
    consecutiveWrong: 0,
    hintActive: false,
    missionCompleted: false,
    revealMissionId: null
  };

  var blinkTimers = [];
  var feedbackTimerId = null;
  var completeTimerId = null;
  var activeDrag = null;

  // -------------------- DOM References --------------------
  var dom = {
    btnHome: document.getElementById('btn-home'),
    txtBtnHome: document.getElementById('txt-btn-home'),
    txtBrandTitle: document.getElementById('txt-brand-title'),
    btnTopStickers: document.getElementById('btn-top-stickers'),
    txtTopStickers: document.getElementById('txt-top-stickers'),
    topStickerCount: document.getElementById('top-sticker-count'),
    btnLangBm: document.getElementById('btn-lang-bm'),
    btnLangBi: document.getElementById('btn-lang-bi'),
    btnMute: document.getElementById('btn-mute'),

    // Screens
    screenStart: document.getElementById('screen-start'),
    screenGame: document.getElementById('screen-game'),
    screenStickers: document.getElementById('screen-stickers'),

    // Start screen
    startPreviewBoy: document.getElementById('start-preview-boy'),
    startPreviewGirl: document.getElementById('start-preview-girl'),
    txtStartTitle: document.getElementById('txt-start-title'),
    txtStartSubtitle: document.getElementById('txt-start-subtitle'),
    skinPickerBox: document.getElementById('skin-picker-box'),
    txtSkinLabel: document.getElementById('txt-skin-label'),
    skinSwatches: document.getElementById('skin-swatches'),
    btnStartPlay: document.getElementById('btn-start-play'),
    txtBtnStart: document.getElementById('txt-btn-start'),
    btnStartStickers: document.getElementById('btn-start-stickers'),
    txtBtnStickerBook: document.getElementById('txt-btn-sticker-book'),

    // Mission screen
    missionStepper: document.getElementById('mission-stepper'),
    btnReplayPrompt: document.getElementById('btn-replay-prompt'),
    missionNumberPill: document.getElementById('mission-number-pill'),
    missionClueBadge: document.getElementById('mission-clue-badge'),
    clueIconWrap: document.getElementById('clue-icon-wrap'),
    clueText: document.getElementById('clue-text'),
    txtMissionPrompt: document.getElementById('txt-mission-prompt'),
    characterStage: document.getElementById('character-stage'),
    stageMotifBg: document.getElementById('stage-motif-bg'),
    stageFestivalProp: document.getElementById('stage-festival-prop'),
    characterStack: document.getElementById('character-stack'),
    layerBase: document.getElementById('layer-base'),
    layersOutfits: document.getElementById('layers-outfits'),
    sparkleLayer: document.getElementById('sparkle-layer'),
    feedbackBubble: document.getElementById('feedback-bubble'),
    txtTrayHeading: document.getElementById('txt-tray-heading'),
    hintBanner: document.getElementById('hint-banner'),
    txtHintBanner: document.getElementById('txt-hint-banner'),
    trayGrid: document.getElementById('tray-grid'),

    // Reveal modal
    revealOverlay: document.getElementById('reveal-overlay'),
    txtRevealYay: document.getElementById('txt-reveal-yay'),
    revealPreview: document.getElementById('reveal-preview'),
    revealOutfitTitle: document.getElementById('reveal-outfit-title'),
    revealOutfitAlt: document.getElementById('reveal-outfit-alt'),
    txtRevealCommunityLabel: document.getElementById('txt-reveal-community-label'),
    revealCommunityValue: document.getElementById('reveal-community-value'),
    txtRevealCelebrationLabel: document.getElementById('txt-reveal-celebration-label'),
    revealCelebrationValue: document.getElementById('reveal-celebration-value'),
    txtRevealFactLabel: document.getElementById('txt-reveal-fact-label'),
    revealFactText: document.getElementById('reveal-fact-text'),
    btnRevealAudio: document.getElementById('btn-reveal-audio'),
    txtBtnListen: document.getElementById('txt-btn-listen'),
    btnRevealNext: document.getElementById('btn-reveal-next'),
    txtBtnNext: document.getElementById('txt-btn-next'),

    // Sticker book screen
    txtStickerTitle: document.getElementById('txt-sticker-title'),
    txtStickerSubtitle: document.getElementById('txt-sticker-subtitle'),
    txtStickerProgress: document.getElementById('txt-sticker-progress'),
    stickerProgressFill: document.getElementById('sticker-progress-fill'),
    btnBackToPlay: document.getElementById('btn-back-to-play'),
    txtBtnBackPlay: document.getElementById('txt-btn-back-play'),
    btnOpenReset: document.getElementById('btn-open-reset'),
    txtBtnReset: document.getElementById('txt-btn-reset'),
    allUnlockedBanner: document.getElementById('all-unlocked-banner'),
    txtAllUnlocked: document.getElementById('txt-all-unlocked'),
    stickerGrid: document.getElementById('sticker-grid'),

    // Reset modal
    resetModal: document.getElementById('reset-modal'),
    txtResetTitle: document.getElementById('txt-reset-title'),
    txtResetBody: document.getElementById('txt-reset-body'),
    btnResetCancel: document.getElementById('btn-reset-cancel'),
    txtBtnCancel: document.getElementById('txt-btn-cancel'),
    btnResetConfirm: document.getElementById('btn-reset-confirm'),
    txtBtnConfirmReset: document.getElementById('txt-btn-confirm-reset'),

    // Floating drag ghost layer
    dragLayer: document.getElementById('drag-layer')
  };

  // -------------------- Persistence Helpers --------------------
  function loadPersistedState() {
    try {
      var savedStickers = localStorage.getItem(STORAGE_STICKERS_KEY);
      if (savedStickers) {
        var parsed = JSON.parse(savedStickers);
        if (parsed && typeof parsed === 'object') {
          state.unlockedStickers = parsed;
        }
      }
      var savedSkin = localStorage.getItem(STORAGE_SKIN_KEY);
      if (savedSkin && Data.getSkinToneById(savedSkin)) {
        state.skinToneId = savedSkin;
      }
      var savedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (savedLang === 'bm' || savedLang === 'bi') {
        state.lang = savedLang;
      }
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  function saveStickers() {
    try {
      localStorage.setItem(STORAGE_STICKERS_KEY, JSON.stringify(state.unlockedStickers));
    } catch (e) {}
  }

  function saveSkinTone() {
    try {
      localStorage.setItem(STORAGE_SKIN_KEY, state.skinToneId);
    } catch (e) {}
  }

  function saveLanguage() {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, state.lang);
    } catch (e) {}
  }

  function getUnlockedCount() {
    return Data.MISSIONS.filter(function (m) {
      return Boolean(state.unlockedStickers[m.id]);
    }).length;
  }

  function getActiveMission() {
    return Data.MISSIONS[state.missionIndex] || Data.MISSIONS[0];
  }

  function getStrings() {
    return Data.UI_STRINGS[state.lang] || Data.UI_STRINGS.bm;
  }

  function getCurrentSkinTone() {
    return Data.getSkinToneById(state.skinToneId);
  }

  // -------------------- Navigation --------------------
  function showScreen(screenName) {
    AudioEngine.stopSpeech();
    clearTimeout(completeTimerId);
    closeRevealModal(false);
    closeResetModal();

    state.screen = screenName;
    dom.screenStart.classList.toggle('is-active', screenName === 'start');
    dom.screenGame.classList.toggle('is-active', screenName === 'game');
    dom.screenStickers.classList.toggle('is-active', screenName === 'stickers');
    dom.btnHome.classList.toggle('hidden', screenName === 'start');

    if (screenName === 'start') {
      clearBlinkTimers();
      renderStartPreviews();
    } else if (screenName === 'game') {
      loadMission(state.missionIndex, true);
    } else if (screenName === 'stickers') {
      clearBlinkTimers();
      renderStickerBook();
    }
  }

  // -------------------- Language Switching (Instantaneous) --------------------
  function setLanguage(lang) {
    if (lang !== 'bm' && lang !== 'bi') return;
    if (state.lang === lang) return;

    state.lang = lang;
    saveLanguage();
    AudioEngine.playClick();
    AudioEngine.stopSpeech();
    document.documentElement.lang = lang === 'bm' ? 'ms' : 'en';

    applyAllTranslations();
  }

  function applyAllTranslations() {
    var t = getStrings();

    document.title = t.appTitle;

    // Header
    dom.txtBtnHome.textContent = t.btnHome;
    dom.txtBrandTitle.textContent = t.appTitle;
    dom.txtTopStickers.textContent = t.btnStickerBook;
    updateStickerCountBadge();

    dom.btnLangBm.classList.toggle('is-active', state.lang === 'bm');
    dom.btnLangBm.setAttribute('aria-pressed', String(state.lang === 'bm'));
    dom.btnLangBi.classList.toggle('is-active', state.lang === 'bi');
    dom.btnLangBi.setAttribute('aria-pressed', String(state.lang === 'bi'));

    updateMuteButtonUI();

    // Start Screen
    dom.txtStartTitle.textContent = t.appTitle;
    dom.txtStartSubtitle.textContent = t.appSubtitle;
    dom.txtSkinLabel.textContent = t.skinToneLabel;
    dom.txtBtnStart.textContent = t.btnStart;
    dom.txtBtnStickerBook.textContent = t.btnStickerBook;
    renderSkinSwatches();

    // Mission Stage (updates prompt, clue, stepper & tray labels instantaneously!)
    dom.txtTrayHeading.textContent = t.trayHeading;
    dom.txtHintBanner.textContent = t.hintActive;
    dom.btnReplayPrompt.setAttribute('aria-label', t.btnReplayAudio);
    dom.btnReplayPrompt.setAttribute('title', t.btnReplayAudio);

    if (state.screen === 'game') {
      renderMissionStepper();
      renderMissionHeader();
      updateTrayLabelsInPlace();
    }

    // Reveal Modal (updates immediately even while open!)
    if (!dom.revealOverlay.classList.contains('hidden') && state.revealMissionId) {
      populateRevealCard(Data.getMissionById(state.revealMissionId));
    }

    // Sticker Book
    dom.txtStickerTitle.textContent = t.stickerBookTitle;
    dom.txtStickerSubtitle.textContent = t.stickerBookSubtitle;
    dom.txtBtnBackPlay.textContent = t.btnBackPlay;
    dom.txtBtnReset.textContent = t.btnReset;
    dom.txtAllUnlocked.textContent = t.allUnlockedBanner;
    if (state.screen === 'stickers') {
      renderStickerBook();
    }

    // Reset Modal
    dom.txtResetTitle.textContent = t.resetConfirmTitle;
    dom.txtResetBody.textContent = t.resetConfirmBody;
    dom.txtBtnCancel.textContent = t.btnCancel;
    dom.txtBtnConfirmReset.textContent = t.btnConfirmReset;
  }

  function updateStickerCountBadge() {
    dom.topStickerCount.textContent = getUnlockedCount() + '/' + Data.MISSIONS.length;
  }

  function updateMuteButtonUI() {
    var t = getStrings();
    var isMuted = AudioEngine.isMuted();
    dom.btnMute.classList.toggle('is-muted', isMuted);
    var label = isMuted ? t.btnSoundOff : t.btnSoundOn;
    dom.btnMute.setAttribute('aria-label', label);
    dom.btnMute.setAttribute('title', label);
    dom.btnMute.setAttribute('aria-pressed', String(isMuted));
  }

  // -------------------- Start Screen Rendering --------------------
  function renderSkinSwatches() {
    // Real painted PNG bases keep their natural skin colors without CSS tinting
    if (dom.skinPickerBox) {
      dom.skinPickerBox.classList.toggle('hidden', Boolean(window.USE_PNG_ASSETS));
    }
    if (window.USE_PNG_ASSETS) return;

    dom.skinSwatches.innerHTML = '';
    Data.SKIN_TONES.forEach(function (tone) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-swatch-btn' + (tone.id === state.skinToneId ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(tone.id === state.skinToneId));
      btn.innerHTML =
        '<span class="swatch-face">' + Assets.getMiniSwatchFaceSvg(tone) + '</span>' +
        '<span>' + tone.label[state.lang] + '</span>';

      btn.addEventListener('click', function () {
        state.skinToneId = tone.id;
        saveSkinTone();
        AudioEngine.playClick();
        renderSkinSwatches();
        renderStartPreviews();
      });

      dom.skinSwatches.appendChild(btn);
    });
  }

  function renderStartPreviews() {
    var skin = getCurrentSkinTone();
    dom.startPreviewBoy.innerHTML = Assets.renderBaseLayer('boy', skin);
    dom.startPreviewGirl.innerHTML = Assets.renderBaseLayer('girl', skin);
  }

  // -------------------- Mission Stage --------------------
  function loadMission(index, speakPrompt) {
    clearTimeout(completeTimerId);
    closeRevealModal(false);
    AudioEngine.stopSpeech();

    state.missionIndex = (index + Data.MISSIONS.length) % Data.MISSIONS.length;
    var mission = getActiveMission();

    state.wornPieces = {};
    state.consecutiveWrong = 0;
    state.hintActive = false;
    state.missionCompleted = false;
    state.trayPieces = Data.buildTrayForMission(mission);

    // Reset stage visual celebration state and load festive prop PNG behind character
    dom.characterStage.classList.remove('is-celebrating', 'is-dragging', 'is-drag-over');
    setFestivalClass(dom.characterStage, mission.festivalTheme);
    dom.stageMotifBg.setAttribute('data-motif', mission.festivalTheme);
    dom.stageFestivalProp.innerHTML = Assets.renderFestivalPropLayer(mission.festivalTheme);
    dom.sparkleLayer.innerHTML = '';
    dom.hintBanner.classList.add('hidden');
    hideFeedbackBubble();

    // Render base character matching mission gender & selected skin tone (blinkable on stage)
    dom.layerBase.innerHTML = Assets.renderBaseLayer(mission.gender, getCurrentSkinTone(), { blinkable: true });
    dom.layersOutfits.innerHTML = '';

    renderMissionStepper();
    renderMissionHeader();
    renderTray();
    restartBlinkLoop();

    if (speakPrompt) {
      // Slight delay so screen transition settles smoothly
      setTimeout(function () {
        if (state.screen === 'game' && getActiveMission().id === mission.id && !state.missionCompleted) {
          speakMissionPrompt(mission);
        }
      }, 260);
    }
  }

  var CHECK_SVG =
    '<svg class="step-check-svg" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />' +
    '</svg>';

  function renderMissionStepper() {
    dom.missionStepper.innerHTML = '';
    Data.MISSIONS.forEach(function (mission, idx) {
      var isCurrent = idx === state.missionIndex;
      var isDone = Boolean(state.unlockedStickers[mission.id]);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mission-step-pill' + (isCurrent ? ' is-current' : '') + (isDone ? ' is-done' : '');
      btn.innerHTML =
        '<span class="step-badge-num">' + (isDone ? CHECK_SVG : mission.order) + '</span>' +
        '<span>' + mission.name[state.lang] + '</span>';

      btn.addEventListener('click', function () {
        AudioEngine.playClick();
        loadMission(idx, true);
      });

      dom.missionStepper.appendChild(btn);
    });
  }

  function renderMissionHeader() {
    var mission = getActiveMission();
    var t = getStrings();

    dom.missionNumberPill.textContent = t.missionBadge + ' ' + mission.order + '/' + Data.MISSIONS.length;
    dom.txtMissionPrompt.textContent = mission.prompt[state.lang];

    setFestivalClass(dom.missionClueBadge, mission.festivalTheme);
    dom.clueIconWrap.innerHTML = Assets.getFestivalIconSvg(mission.festivalTheme);
    dom.clueText.textContent = mission.celebration[state.lang];
  }

  function speakMissionPrompt(mission) {
    var text = mission.prompt[state.lang];
    AudioEngine.speak('mission_' + mission.id, text, state.lang, {
      onStart: function () {
        dom.btnReplayPrompt.classList.add('is-speaking');
      },
      onEnd: function () {
        dom.btnReplayPrompt.classList.remove('is-speaking');
      }
    });
  }

  function renderTray() {
    dom.trayGrid.innerHTML = '';
    var mission = getActiveMission();

    state.trayPieces.forEach(function (piece) {
      var isWorn = Boolean(state.wornPieces[piece.id]);
      var isRequired = mission.requiredPieces.indexOf(piece.id) !== -1;

      var card = document.createElement('div');
      card.className = 'tray-item';
      card.dataset.pieceId = piece.id;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', isWorn ? '-1' : '0');
      card.setAttribute('aria-label', piece.label[state.lang]);

      if (isWorn) {
        card.classList.add('is-worn');
      } else if (state.hintActive && isRequired) {
        card.classList.add('hint-glow');
      }

      card.innerHTML =
        '<div class="tray-thumb">' + Assets.renderPieceLayer(piece.id, { isTray: true }) + '</div>' +
        '<div class="tray-label">' + piece.label[state.lang] + '</div>';

      // Pointer Events drag-and-drop (smooth on both mouse and touch screens)
      card.addEventListener('pointerdown', function (ev) {
        handleTrayPointerDown(ev, piece, card);
      });

      // Keyboard accessibility fallback (Enter/Space attempts to dress piece)
      card.addEventListener('keydown', function (ev) {
        if ((ev.key === 'Enter' || ev.key === ' ') && !state.wornPieces[piece.id] && !state.missionCompleted) {
          ev.preventDefault();
          evaluateDrop(piece, card, null);
        }
      });

      dom.trayGrid.appendChild(card);
    });
  }

  function updateTrayLabelsInPlace() {
    var items = dom.trayGrid.querySelectorAll('.tray-item');
    items.forEach(function (el) {
      var piece = Data.getPieceById(el.dataset.pieceId);
      if (!piece) return;
      var labelEl = el.querySelector('.tray-label');
      if (labelEl) {
        labelEl.textContent = piece.label[state.lang];
      }
      el.setAttribute('aria-label', piece.label[state.lang]);
    });
  }

  function refreshTrayStates() {
    var mission = getActiveMission();
    var items = dom.trayGrid.querySelectorAll('.tray-item');
    items.forEach(function (el) {
      var pid = el.dataset.pieceId;
      var isWorn = Boolean(state.wornPieces[pid]);
      var isRequired = mission.requiredPieces.indexOf(pid) !== -1;
      el.classList.toggle('is-worn', isWorn);
      el.classList.toggle('hint-glow', Boolean(state.hintActive && isRequired && !isWorn));
      el.setAttribute('tabindex', isWorn ? '-1' : '0');
    });
    dom.hintBanner.classList.toggle('hidden', !state.hintActive);
  }

  // -------------------- Pointer Events Drag-and-Drop --------------------
  function handleTrayPointerDown(ev, piece, sourceCard) {
    if (state.missionCompleted || state.wornPieces[piece.id] || activeDrag) return;
    if (ev.button !== undefined && ev.button !== 0 && ev.pointerType === 'mouse') return;

    ev.preventDefault();
    AudioEngine.playLift();

    var ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.innerHTML = Assets.renderPieceLayer(piece.id, { isTray: true });
    ghost.style.left = ev.clientX + 'px';
    ghost.style.top = ev.clientY + 'px';
    ghost.style.transform = 'scale(1.12) rotate(0deg)';
    dom.dragLayer.appendChild(ghost);

    sourceCard.classList.add('is-dragging-source');
    dom.characterStage.classList.add('is-dragging');

    activeDrag = {
      pointerId: ev.pointerId,
      piece: piece,
      sourceCard: sourceCard,
      ghost: ghost,
      lastX: ev.clientX,
      tiltDeg: 0
    };

    try {
      sourceCard.setPointerCapture(ev.pointerId);
    } catch (e) {}

    window.addEventListener('pointermove', handlePointerMove, { passive: false });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);
  }

  function isOverCharacterHitbox(clientX, clientY) {
    var rect = dom.characterStage.getBoundingClientRect();
    // Generous +28px forgiving margin around the entire square stage for 6-year-olds
    var pad = 28;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  }

  function handlePointerMove(ev) {
    if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;
    ev.preventDefault();

    var dx = ev.clientX - activeDrag.lastX;
    activeDrag.lastX = ev.clientX;

    // Smooth horizontal-velocity tilt clamped gently to +/-14 degrees
    var targetTilt = Math.max(-14, Math.min(14, dx * 0.75));
    activeDrag.tiltDeg = activeDrag.tiltDeg * 0.65 + targetTilt * 0.35;

    activeDrag.ghost.style.left = ev.clientX + 'px';
    activeDrag.ghost.style.top = ev.clientY + 'px';
    activeDrag.ghost.style.transform = 'scale(1.12) rotate(' + activeDrag.tiltDeg.toFixed(1) + 'deg)';

    var overStage = isOverCharacterHitbox(ev.clientX, ev.clientY);
    dom.characterStage.classList.toggle('is-drag-over', overStage);
  }

  function cleanupDragListeners() {
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('pointercancel', handlePointerCancel);
    dom.characterStage.classList.remove('is-dragging', 'is-drag-over');
  }

  function handlePointerUp(ev) {
    if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;

    var drag = activeDrag;
    activeDrag = null;
    cleanupDragListeners();

    try {
      drag.sourceCard.releasePointerCapture(ev.pointerId);
    } catch (e) {}

    var droppedOnCharacter = isOverCharacterHitbox(ev.clientX, ev.clientY);

    if (droppedOnCharacter) {
      evaluateDrop(drag.piece, drag.sourceCard, drag.ghost);
    } else {
      // Dropped outside stage: smoothly glide back without penalizing
      slideGhostBackToTray(drag.ghost, drag.sourceCard);
    }
  }

  function handlePointerCancel(ev) {
    if (!activeDrag || ev.pointerId !== activeDrag.pointerId) return;
    var drag = activeDrag;
    activeDrag = null;
    cleanupDragListeners();
    slideGhostBackToTray(drag.ghost, drag.sourceCard);
  }

  function slideGhostBackToTray(ghost, sourceCard) {
    var rect = sourceCard.getBoundingClientRect();
    var targetX = rect.left + rect.width / 2;
    var targetY = rect.top + rect.height / 2;

    ghost.classList.add('is-returning');
    requestAnimationFrame(function () {
      ghost.style.left = targetX + 'px';
      ghost.style.top = targetY + 'px';
      ghost.style.transform = 'scale(0.65) rotate(0deg)';
      ghost.style.opacity = '0.2';
    });

    setTimeout(function () {
      if (ghost.parentNode) ghost.parentNode.removeChild(ghost);
      sourceCard.classList.remove('is-dragging-source');
    }, 320);
  }

  // -------------------- Drop Evaluation & Progressive Hint --------------------
  function evaluateDrop(piece, sourceCard, ghost) {
    var mission = getActiveMission();
    var isRequired = mission.requiredPieces.indexOf(piece.id) !== -1;

    if (isRequired && !state.wornPieces[piece.id]) {
      // CORRECT SNAP!
      if (ghost && ghost.parentNode) {
        ghost.parentNode.removeChild(ghost);
      }
      sourceCard.classList.remove('is-dragging-source');

      state.wornPieces[piece.id] = true;
      state.consecutiveWrong = 0;
      state.hintActive = false;

      mountOutfitPieceOnStage(piece);
      AudioEngine.playSnapCorrect();
      triggerCharacterHappyBounce();
      spawnSparkleBurst();
      showFeedbackBubble(getStrings().greatJob, true);
      refreshTrayStates();

      // Check if all required pieces are now worn
      var allDone = mission.requiredPieces.every(function (id) {
        return Boolean(state.wornPieces[id]);
      });

      if (allDone) {
        handleMissionComplete(mission);
      }
    } else {
      // WRONG DISTRACTOR DROP (kind, zero harsh red/buzz)
      AudioEngine.playWrongDrop();
      state.consecutiveWrong += 1;

      if (state.consecutiveWrong >= 2) {
        state.hintActive = true;
        refreshTrayStates();
      }

      showFeedbackBubble(getStrings().tryAgain, false);

      if (ghost) {
        ghost.classList.add('is-wiggling');
        setTimeout(function () {
          ghost.classList.remove('is-wiggling');
          slideGhostBackToTray(ghost, sourceCard);
        }, 410);
      } else {
        sourceCard.classList.remove('is-dragging-source');
      }
    }
  }

  /**
   * Always renders snapped pieces at coordinates (0, 0) with their exact
   * configured CSS z-index regardless of the order the child dragged them.
   */
  function mountOutfitPieceOnStage(piece) {
    var layer = document.createElement('div');
    layer.className = 'outfit-layer just-snapped';
    layer.dataset.pieceId = piece.id;
    layer.style.zIndex = String(piece.zIndex);
    layer.innerHTML = Assets.renderPieceLayer(piece.id, { isTray: false });

    dom.layersOutfits.appendChild(layer);

    setTimeout(function () {
      layer.classList.remove('just-snapped');
    }, 560);
  }

  function triggerCharacterHappyBounce() {
    dom.characterStack.classList.remove('is-happy-bounce');
    // Force reflow to restart animation reliably
    void dom.characterStack.offsetWidth;
    dom.characterStack.classList.add('is-happy-bounce');
    setTimeout(function () {
      dom.characterStack.classList.remove('is-happy-bounce');
    }, 600);
  }

  /**
   * Pure CSS geometric celebration burst (expanding rings + circular dots in
   * #E5B83B gold and #AAD7E2 sky blue — zero emojis or text glyphs).
   */
  function spawnSparkleBurst() {
    var colors = ['#E5B83B', '#AAD7E2', '#E5B83B', '#7BAEC2', '#E5B83B', '#AAD7E2', '#E5B83B', '#AAD7E2', '#F7E8B5', '#E5B83B'];
    dom.sparkleLayer.innerHTML = '';

    var ringGold = document.createElement('span');
    ringGold.className = 'burst-ring';
    dom.sparkleLayer.appendChild(ringGold);

    var ringSky = document.createElement('span');
    ringSky.className = 'burst-ring burst-ring--sky';
    dom.sparkleLayer.appendChild(ringSky);

    colors.forEach(function (dotColor, idx) {
      var angle = (Math.PI * 2 * idx) / colors.length + (Math.random() * 0.25 - 0.125);
      var dist = 108 + Math.random() * 68;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist;
      var sz = idx % 2 === 0 ? 15 : 11;

      var dot = document.createElement('span');
      dot.className = 'burst-dot';
      dot.style.setProperty('--tx', tx.toFixed(0) + 'px');
      dot.style.setProperty('--ty', ty.toFixed(0) + 'px');
      dot.style.setProperty('--sz', sz + 'px');
      dot.style.setProperty('--dot-color', dotColor);
      dom.sparkleLayer.appendChild(dot);
    });

    setTimeout(function () {
      dom.sparkleLayer.innerHTML = '';
    }, 800);
  }

  function showFeedbackBubble(text, isPositive) {
    clearTimeout(feedbackTimerId);
    dom.feedbackBubble.textContent = text;
    dom.feedbackBubble.classList.toggle('is-positive', Boolean(isPositive));
    dom.feedbackBubble.classList.add('is-visible');

    feedbackTimerId = setTimeout(function () {
      hideFeedbackBubble();
    }, 1500);
  }

  function hideFeedbackBubble() {
    clearTimeout(feedbackTimerId);
    dom.feedbackBubble.classList.remove('is-visible');
  }

  // -------------------- Mission Complete & Learning Reveal Card --------------------
  function handleMissionComplete(mission) {
    state.missionCompleted = true;

    // Unlock sticker immediately and persist to localStorage
    state.unlockedStickers[mission.id] = true;
    saveStickers();
    updateStickerCountBadge();
    renderMissionStepper();

    // Fade in soft sky/ice backdrop + festive prop PNG behind character
    dom.stageMotifBg.setAttribute('data-motif', mission.festivalTheme);
    dom.stageFestivalProp.innerHTML = Assets.renderFestivalPropLayer(mission.festivalTheme);
    dom.characterStage.classList.add('is-celebrating');

    AudioEngine.playMissionComplete();
    spawnSparkleBurst();

    // Pause briefly so child enjoys the finished dressed character & motif crossfade
    clearTimeout(completeTimerId);
    completeTimerId = setTimeout(function () {
      openRevealModal(mission);
    }, 780);
  }

  function buildFullOutfitStackHtml(mission, skinTone, options) {
    var opts = options || {};
    var html = [];
    html.push('<div class="festive-bg" aria-hidden="true"></div>');
    html.push('<div class="festival-prop" aria-hidden="true">' + Assets.renderFestivalPropLayer(mission.festivalTheme) + '</div>');
    html.push('<div class="sticker-art-layers">');
    html.push('<div class="stack-layer layer-base">' + Assets.renderBaseLayer(mission.gender, skinTone, { blinkable: Boolean(opts.blinkable) }) + '</div>');

    mission.requiredPieces.forEach(function (pieceId) {
      var p = Data.getPieceById(pieceId);
      if (p) {
        html.push(
          '<div class="outfit-layer" style="z-index: ' + p.zIndex + ';">' +
          Assets.renderPieceLayer(p.id, { isTray: false }) +
          '</div>'
        );
      }
    });

    html.push('</div>');
    return html.join('');
  }

  var FESTIVAL_CLASSES = ['festival-raya', 'festival-cny', 'festival-deepavali'];

  function setFestivalClass(el, theme) {
    if (!el) return;
    FESTIVAL_CLASSES.forEach(function (cls) {
      el.classList.remove(cls);
    });
    el.classList.add('festival-' + theme);
  }

  function populateRevealCard(mission) {
    var t = getStrings();
    var otherLang = state.lang === 'bm' ? 'bi' : 'bm';

    dom.txtRevealYay.textContent = t.revealYay;
    setFestivalClass(dom.revealPreview, mission.festivalTheme);
    dom.revealPreview.innerHTML = buildFullOutfitStackHtml(mission, getCurrentSkinTone(), { blinkable: true });

    dom.revealOutfitTitle.textContent = mission.name[state.lang];
    dom.revealOutfitAlt.textContent =
      mission.name.bm === mission.name.bi
        ? mission.community.bm + ' • ' + mission.community.bi
        : mission.name[otherLang];

    dom.txtRevealCommunityLabel.textContent = t.revealCommunityLabel;
    dom.revealCommunityValue.textContent =
      state.lang === 'bm'
        ? mission.community.bm + ' (' + mission.community.bi + ')'
        : mission.community.bi + ' (' + mission.community.bm + ')';

    dom.txtRevealCelebrationLabel.textContent = t.revealCelebrationLabel;
    dom.revealCelebrationValue.textContent = mission.celebration[state.lang];

    dom.txtRevealFactLabel.textContent = t.revealFactLabel;
    dom.revealFactText.textContent = mission.funFact[state.lang];

    dom.txtBtnListen.textContent = t.btnListen;

    var isLastMission = state.missionIndex === Data.MISSIONS.length - 1;
    dom.txtBtnNext.textContent = isLastMission ? t.btnFinishToStickers : t.btnNext;
  }

  function openRevealModal(mission) {
    state.revealMissionId = mission.id;
    populateRevealCard(mission);
    dom.revealOverlay.classList.remove('hidden');
    restartBlinkLoop();
    speakOutfitReveal(mission, dom.btnRevealAudio);
  }

  function closeRevealModal(stopAudio) {
    if (stopAudio) AudioEngine.stopSpeech();
    state.revealMissionId = null;
    dom.revealOverlay.classList.add('hidden');
    dom.btnRevealAudio.classList.remove('is-speaking');
    if (state.screen === 'game') {
      restartBlinkLoop();
    } else {
      clearBlinkTimers();
    }
  }

  function speakOutfitReveal(mission, indicatorEl) {
    var text = mission.revealAudioText[state.lang];
    AudioEngine.speak(mission.id, text, state.lang, {
      onStart: function () {
        if (indicatorEl) indicatorEl.classList.add('is-speaking');
      },
      onEnd: function () {
        if (indicatorEl) indicatorEl.classList.remove('is-speaking');
      }
    });
  }

  // -------------------- Sticker Book --------------------
  function renderStickerBook() {
    var t = getStrings();
    var unlockedCount = getUnlockedCount();
    var skin = getCurrentSkinTone();

    dom.txtStickerProgress.textContent = t.stickerProgress.replace('{count}', String(unlockedCount));
    if (dom.stickerProgressFill) {
      dom.stickerProgressFill.style.width = ((unlockedCount / Data.MISSIONS.length) * 100).toFixed(0) + '%';
    }
    dom.allUnlockedBanner.classList.toggle('hidden', unlockedCount < Data.MISSIONS.length);

    dom.stickerGrid.innerHTML = '';

    Data.MISSIONS.forEach(function (mission, idx) {
      var isUnlocked = Boolean(state.unlockedStickers[mission.id]);
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'sticker-card ' + (isUnlocked ? 'is-unlocked' : 'is-locked');
      card.dataset.missionId = mission.id;

      var artMarkup = buildFullOutfitStackHtml(mission, skin);
      var statusMarkup = isUnlocked
        ? '<span class="sticker-listen-pill"><img class="icon-img" src="assets/images/icons/sound.png" alt="" draggable="false" /><span>' + t.stickerTapListen + '</span></span>'
        : '<span class="sticker-locked-pill">' + t.stickerLocked + '</span>';

      var unlockedBadge = isUnlocked
        ? '<span class="sticker-star-ribbon icon-badge icon-badge--sm" aria-hidden="true"><img src="assets/images/icons/achievement.png" alt="" draggable="false" /></span>'
        : '';

      card.innerHTML =
        unlockedBadge +
        '<div class="sticker-art' + (isUnlocked ? ' festive-frame festival-' + mission.festivalTheme : '') + '">' + artMarkup + '</div>' +
        '<div class="sticker-name">' + (isUnlocked ? mission.name[state.lang] : '???') + '</div>' +
        '<div class="sticker-meta">' +
          (isUnlocked ? mission.community[state.lang] + ' / ' + mission.celebration[state.lang] : t.missionBadge + ' ' + mission.order) +
        '</div>' +
        statusMarkup;

      if (isUnlocked) {
        card.addEventListener('click', function () {
          // Clear speaking state on other cards
          dom.stickerGrid.querySelectorAll('.sticker-card.is-speaking').forEach(function (el) {
            el.classList.remove('is-speaking');
          });
          speakOutfitReveal(mission, card);
        });
      } else {
        // Clicking a locked sticker kindly jumps the child directly to that mission!
        card.addEventListener('click', function () {
          AudioEngine.playClick();
          state.missionIndex = idx;
          showScreen('game');
        });
      }

      dom.stickerGrid.appendChild(card);
    });
  }

  // -------------------- Reset Modal --------------------
  function openResetModal() {
    AudioEngine.playClick();
    dom.resetModal.classList.remove('hidden');
  }

  function closeResetModal() {
    dom.resetModal.classList.add('hidden');
  }

  function performReset() {
    state.unlockedStickers = {};
    saveStickers();
    AudioEngine.playClick();
    closeResetModal();
    updateStickerCountBadge();
    renderStickerBook();
    renderMissionStepper();
  }

  // -------------------- Periodic Natural Eye Blink (3.2s - 5.8s) --------------------
  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function addBlinkTimeout(fn, ms) {
    var id = setTimeout(fn, ms);
    blinkTimers.push(id);
    return id;
  }

  function setBlinkTargetsState(isClosed) {
    var targets = getActiveBlinkTargets();
    targets.forEach(function (el) {
      el.classList.toggle('is-blinking', Boolean(isClosed));
    });
  }

  function clearBlinkTimers() {
    while (blinkTimers.length) {
      clearTimeout(blinkTimers.pop());
    }
    var allBlinking = document.querySelectorAll('.is-blinking');
    allBlinking.forEach(function (el) {
      el.classList.remove('is-blinking');
    });
  }

  function getActiveBlinkTargets() {
    var targets = [];
    if (!dom.revealOverlay.classList.contains('hidden')) {
      var revealBase = dom.revealPreview.querySelector('.layer-base');
      if (revealBase) targets.push(revealBase);
    } else if (state.screen === 'game') {
      if (dom.layerBase) targets.push(dom.layerBase);
    }
    return targets;
  }

  function restartBlinkLoop() {
    clearBlinkTimers();
    if (prefersReducedMotion()) return;
    if (!getActiveBlinkTargets().length) return;
    scheduleNextBlink();
  }

  function scheduleNextBlink() {
    if (prefersReducedMotion()) {
      clearBlinkTimers();
      return;
    }
    // Random interval between 3.2s and 5.8s
    var delay = 3200 + Math.random() * 2600;
    addBlinkTimeout(function () {
      if (prefersReducedMotion() || !getActiveBlinkTargets().length) {
        clearBlinkTimers();
        return;
      }

      var isDoubleBlink = Math.random() < 0.2;
      setBlinkTargetsState(true);

      // First blink closed for ~130ms
      addBlinkTimeout(function () {
        setBlinkTargetsState(false);

        if (isDoubleBlink) {
          // Quick double-blink: 110ms open, then 130ms closed
          addBlinkTimeout(function () {
            if (prefersReducedMotion() || !getActiveBlinkTargets().length) {
              clearBlinkTimers();
              return;
            }
            setBlinkTargetsState(true);
            addBlinkTimeout(function () {
              setBlinkTargetsState(false);
              scheduleNextBlink();
            }, 130);
          }, 110);
        } else {
          scheduleNextBlink();
        }
      }, 130);
    }, delay);
  }

  // -------------------- Event Bindings --------------------
  function bindEvents() {
    dom.btnLangBm.addEventListener('click', function () { setLanguage('bm'); });
    dom.btnLangBi.addEventListener('click', function () { setLanguage('bi'); });

    dom.btnMute.addEventListener('click', function () {
      AudioEngine.toggleMute();
      updateMuteButtonUI();
    });

    dom.btnHome.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('start');
    });

    dom.btnTopStickers.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('stickers');
    });

    dom.btnStartPlay.addEventListener('click', function () {
      AudioEngine.playClick();
      // Start at the first incomplete mission, or Mission 1 if all unlocked
      var firstPending = Data.MISSIONS.findIndex(function (m) {
        return !state.unlockedStickers[m.id];
      });
      state.missionIndex = firstPending !== -1 ? firstPending : 0;
      showScreen('game');
    });

    dom.btnStartStickers.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('stickers');
    });

    dom.btnReplayPrompt.addEventListener('click', function () {
      speakMissionPrompt(getActiveMission());
    });

    dom.btnRevealAudio.addEventListener('click', function () {
      if (state.revealMissionId) {
        speakOutfitReveal(Data.getMissionById(state.revealMissionId), dom.btnRevealAudio);
      }
    });

    dom.btnRevealNext.addEventListener('click', function () {
      AudioEngine.playClick();
      var isLast = state.missionIndex === Data.MISSIONS.length - 1;
      closeRevealModal(true);
      if (isLast) {
        showScreen('stickers');
      } else {
        loadMission(state.missionIndex + 1, true);
      }
    });

    dom.btnBackToPlay.addEventListener('click', function () {
      AudioEngine.playClick();
      showScreen('game');
    });

    dom.btnOpenReset.addEventListener('click', openResetModal);
    dom.btnResetCancel.addEventListener('click', function () {
      AudioEngine.playClick();
      closeResetModal();
    });
    dom.btnResetConfirm.addEventListener('click', performReset);

    // Close reset modal on backdrop click
    dom.resetModal.addEventListener('click', function (ev) {
      if (ev.target === dom.resetModal) {
        closeResetModal();
      }
    });
  }

  // -------------------- Initialization --------------------
  function init() {
    loadPersistedState();
    if (Assets.preloadBlinkAssets) {
      Assets.preloadBlinkAssets();
    }
    document.documentElement.lang = state.lang === 'bm' ? 'ms' : 'en';
    bindEvents();
    applyAllTranslations();
    renderStartPreviews();

    if (window.matchMedia) {
      var motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
      var onMotionChange = function () {
        if (motionMq.matches) {
          clearBlinkTimers();
        } else if (state.screen === 'game') {
          restartBlinkLoop();
        }
      };
      if (typeof motionMq.addEventListener === 'function') {
        motionMq.addEventListener('change', onMotionChange);
      } else if (typeof motionMq.addListener === 'function') {
        motionMq.addListener(onMotionChange);
      }
    }
  }

  init();
})();
