/* ==========================================================================
   data.js — Bilingual Educational Data, Missions, Pieces & Skin Swatches
   Classic global namespace (window.AppData) for direct file:// compatibility
   ========================================================================== */

(function () {
  'use strict';

  const SKIN_TONES = [
    {
      id: 'light',
      label: { bm: 'Tona 1', bi: 'Tone 1' },
      base: '#F7D0B6',
      shade: '#E3B08F',
      blush: '#F49797',
      pngFilter: 'brightness(1.06) saturate(0.94)'
    },
    {
      id: 'medium',
      label: { bm: 'Tona 2', bi: 'Tone 2' },
      base: '#DCA074',
      shade: '#C18255',
      blush: '#E4827C',
      pngFilter: 'none'
    },
    {
      id: 'deep',
      label: { bm: 'Tona 3', bi: 'Tone 3' },
      base: '#9A6443',
      shade: '#7C4B2D',
      blush: '#BA655F',
      pngFilter: 'brightness(0.76) saturate(1.12) contrast(1.04)'
    }
  ];

  const PIECES = {
    // --- BOY PIECES (7 total) ---
    baju_melayu_top: {
      id: 'baju_melayu_top',
      gender: 'boy',
      missionId: 'baju_melayu',
      zIndex: 3,
      label: { bm: 'Baju & Seluar', bi: 'Shirt & Trousers' },
      trayViewBox: '290 365 420 525'
    },
    baju_melayu_sampin: {
      id: 'baju_melayu_sampin',
      gender: 'boy',
      missionId: 'baju_melayu',
      zIndex: 4,
      label: { bm: 'Sampin', bi: 'Waist Cloth' },
      trayViewBox: '345 535 310 220'
    },
    baju_melayu_songkok: {
      id: 'baju_melayu_songkok',
      gender: 'boy',
      missionId: 'baju_melayu',
      zIndex: 5,
      label: { bm: 'Songkok', bi: 'Cap' },
      trayViewBox: '360 72 280 165'
    },
    samfu_pants: {
      id: 'samfu_pants',
      gender: 'boy',
      missionId: 'samfu',
      zIndex: 3,
      label: { bm: 'Seluar', bi: 'Trousers' },
      trayViewBox: '350 560 300 340'
    },
    samfu_top: {
      id: 'samfu_top',
      gender: 'boy',
      missionId: 'samfu',
      zIndex: 4,
      label: { bm: 'Baju Samfu', bi: 'Tang Jacket' },
      trayViewBox: '295 365 410 330'
    },
    kurta_pants: {
      id: 'kurta_pants',
      gender: 'boy',
      missionId: 'kurta',
      zIndex: 3,
      label: { bm: 'Seluar', bi: 'Trousers' },
      trayViewBox: '350 560 300 340'
    },
    kurta_top: {
      id: 'kurta_top',
      gender: 'boy',
      missionId: 'kurta',
      zIndex: 4,
      label: { bm: 'Kurta / Jippa', bi: 'Kurta / Jippa' },
      trayViewBox: '295 365 410 385'
    },

    // --- GIRL PIECES (7 total) ---
    baju_kurung_skirt: {
      id: 'baju_kurung_skirt',
      gender: 'girl',
      missionId: 'baju_kurung',
      zIndex: 3,
      label: { bm: 'Kain Kurung', bi: 'Long Skirt' },
      trayViewBox: '340 555 320 345'
    },
    baju_kurung_top: {
      id: 'baju_kurung_top',
      gender: 'girl',
      missionId: 'baju_kurung',
      zIndex: 4,
      label: { bm: 'Baju Kurung', bi: 'Tunic' },
      trayViewBox: '295 375 410 365'
    },
    baju_kurung_tudung: {
      id: 'baju_kurung_tudung',
      gender: 'girl',
      missionId: 'baju_kurung',
      zIndex: 5,
      label: { bm: 'Tudung', bi: 'Headscarf' },
      trayViewBox: '335 110 330 430'
    },
    cheongsam_dress: {
      id: 'cheongsam_dress',
      gender: 'girl',
      missionId: 'cheongsam',
      zIndex: 4,
      label: { bm: 'Cheongsam', bi: 'Dress' },
      trayViewBox: '330 370 340 495'
    },
    cheongsam_hair: {
      id: 'cheongsam_hair',
      gender: 'girl',
      missionId: 'cheongsam',
      zIndex: 5,
      label: { bm: 'Pita Rambut', bi: 'Hair Ribbons' },
      trayViewBox: '310 115 380 215'
    },
    sari_base: {
      id: 'sari_base',
      gender: 'girl',
      missionId: 'sari',
      zIndex: 3,
      label: { bm: 'Blouse & Kain Dalam', bi: 'Blouse & Skirt' },
      trayViewBox: '325 380 350 515'
    },
    sari_drape: {
      id: 'sari_drape',
      gender: 'girl',
      missionId: 'sari',
      zIndex: 4,
      label: { bm: 'Kain Sari', bi: 'Sari Drape' },
      trayViewBox: '330 385 340 505'
    }
  };

  const MISSIONS = [
    {
      id: 'baju_melayu',
      order: 1,
      gender: 'boy',
      festivalTheme: 'raya',
      clueColor: '#1E9B6C',
      clueBg: '#E3F8EE',
      name: {
        bm: 'Baju Melayu',
        bi: 'Baju Melayu'
      },
      community: {
        bm: 'Melayu',
        bi: 'Malay'
      },
      celebration: {
        bm: 'Hari Raya Aidilfitri',
        bi: 'Hari Raya Aidilfitri'
      },
      prompt: {
        bm: 'Cari dan pasangkan Baju Melayu, Sampin & Songkok!',
        bi: 'Find and dress the Baju Melayu, Sampin & Songkok!'
      },
      funFact: {
        bm: 'Baju Melayu dipakai dengan sampin bercorak cantik dan songkok hitam semasa Hari Raya!',
        bi: 'Baju Melayu is worn with a patterned sampin and black songkok during Hari Raya!'
      },
      revealAudioText: {
        bm: 'Baju Melayu! Pakaian tradisional kaum Melayu untuk sambutan Hari Raya Aidilfitri.',
        bi: 'Baju Melayu! Traditional Malay outfit worn for Hari Raya Aidilfitri.'
      },
      requiredPieces: ['baju_melayu_top', 'baju_melayu_sampin', 'baju_melayu_songkok'],
      distractorCount: 2
    },
    {
      id: 'baju_kurung',
      order: 2,
      gender: 'girl',
      festivalTheme: 'raya',
      clueColor: '#1E9B6C',
      clueBg: '#E3F8EE',
      name: {
        bm: 'Baju Kurung',
        bi: 'Baju Kurung'
      },
      community: {
        bm: 'Melayu',
        bi: 'Malay'
      },
      celebration: {
        bm: 'Hari Raya Aidilfitri',
        bi: 'Hari Raya Aidilfitri'
      },
      prompt: {
        bm: 'Cari dan pasangkan Baju Kurung & Tudung!',
        bi: 'Find and dress the Baju Kurung & Tudung!'
      },
      funFact: {
        bm: 'Baju Kurung sangat selesa dan labuh, selalu dipakai ketika Hari Raya Aidilfitri.',
        bi: 'Baju Kurung is comfy and graceful, often worn to celebrate Hari Raya Aidilfitri.'
      },
      revealAudioText: {
        bm: 'Baju Kurung! Pakaian tradisional kaum Melayu untuk sambutan Hari Raya Aidilfitri.',
        bi: 'Baju Kurung! Traditional Malay outfit worn for Hari Raya Aidilfitri.'
      },
      requiredPieces: ['baju_kurung_skirt', 'baju_kurung_top', 'baju_kurung_tudung'],
      distractorCount: 2
    },
    {
      id: 'samfu',
      order: 3,
      gender: 'boy',
      festivalTheme: 'cny',
      clueColor: '#D64045',
      clueBg: '#FDECEC',
      name: {
        bm: 'Samfu',
        bi: 'Samfu'
      },
      community: {
        bm: 'Cina',
        bi: 'Chinese'
      },
      celebration: {
        bm: 'Tahun Baharu Cina',
        bi: 'Chinese New Year'
      },
      prompt: {
        bm: 'Cari dan pasangkan Samfu!',
        bi: 'Find and dress the Samfu!'
      },
      funFact: {
        bm: 'Samfu berwarna merah ceria melambangkan tuah dan kegembiraan pada Tahun Baharu Cina!',
        bi: 'A bright red Samfu stands for good luck and happiness during Chinese New Year!'
      },
      revealAudioText: {
        bm: 'Samfu! Pakaian tradisional kaum Cina untuk sambutan Tahun Baharu Cina.',
        bi: 'Samfu! Traditional Chinese outfit worn for Chinese New Year.'
      },
      requiredPieces: ['samfu_pants', 'samfu_top'],
      distractorCount: 3
    },
    {
      id: 'cheongsam',
      order: 4,
      gender: 'girl',
      festivalTheme: 'cny',
      clueColor: '#D64045',
      clueBg: '#FDECEC',
      name: {
        bm: 'Cheongsam',
        bi: 'Cheongsam'
      },
      community: {
        bm: 'Cina',
        bi: 'Chinese'
      },
      celebration: {
        bm: 'Tahun Baharu Cina',
        bi: 'Chinese New Year'
      },
      prompt: {
        bm: 'Cari dan pasangkan Cheongsam & Pita Rambut!',
        bi: 'Find and dress the Cheongsam & Hair Ribbons!'
      },
      funFact: {
        bm: 'Cheongsam mempunyai kolar tinggi dan butang simpulan cantik berbentuk bunga.',
        bi: 'Cheongsam has a neat high collar and pretty knotted buttons across the front.'
      },
      revealAudioText: {
        bm: 'Cheongsam! Pakaian tradisional kaum Cina untuk sambutan Tahun Baharu Cina.',
        bi: 'Cheongsam! Traditional Chinese outfit worn for Chinese New Year.'
      },
      requiredPieces: ['cheongsam_dress', 'cheongsam_hair'],
      distractorCount: 3
    },
    {
      id: 'kurta',
      order: 5,
      gender: 'boy',
      festivalTheme: 'deepavali',
      clueColor: '#C97B10',
      clueBg: '#FFF4DC',
      name: {
        bm: 'Kurta / Jippa',
        bi: 'Kurta / Jippa'
      },
      community: {
        bm: 'India',
        bi: 'Indian'
      },
      celebration: {
        bm: 'Deepavali',
        bi: 'Deepavali'
      },
      prompt: {
        bm: 'Cari dan pasangkan Kurta / Jippa!',
        bi: 'Find and dress the Kurta / Jippa!'
      },
      funFact: {
        bm: 'Kurta yang cerah dan bersulam indah dipakai semasa Pesta Cahaya Deepavali!',
        bi: 'A bright embroidered Kurta is worn to celebrate Deepavali, the Festival of Lights!'
      },
      revealAudioText: {
        bm: 'Kurta atau Jippa! Pakaian tradisional kaum India untuk sambutan Deepavali.',
        bi: 'Kurta or Jippa! Traditional Indian outfit worn for Deepavali.'
      },
      requiredPieces: ['kurta_pants', 'kurta_top'],
      distractorCount: 3
    },
    {
      id: 'sari',
      order: 6,
      gender: 'girl',
      festivalTheme: 'deepavali',
      clueColor: '#C97B10',
      clueBg: '#FFF4DC',
      name: {
        bm: 'Sari',
        bi: 'Sari'
      },
      community: {
        bm: 'India',
        bi: 'Indian'
      },
      celebration: {
        bm: 'Deepavali',
        bi: 'Deepavali'
      },
      prompt: {
        bm: 'Cari dan pasangkan Sari!',
        bi: 'Find and dress the Sari!'
      },
      funFact: {
        bm: 'Sari diperbuat daripada kain panjang berwarna-warni dengan corak emas yang berkilau!',
        bi: 'A Sari is a long colourful cloth draped gracefully with shiny gold borders!'
      },
      revealAudioText: {
        bm: 'Sari! Pakaian tradisional kaum India untuk sambutan Deepavali.',
        bi: 'Sari! Traditional Indian outfit worn for Deepavali.'
      },
      requiredPieces: ['sari_base', 'sari_drape'],
      distractorCount: 3
    }
  ];

  const UI_STRINGS = {
    bm: {
      appTitle: 'Pakaian Tradisional Malaysia',
      appSubtitle: 'Jom kenali dan gayakan pakaian tradisional bersama-sama!',
      skinToneLabel: 'Pilih warna kulit watak:',
      btnStart: 'Mula!',
      btnStickerBook: 'Buku Stiker',
      btnHome: 'Utama',
      btnSoundOn: 'Bunyi Hidup',
      btnSoundOff: 'Bunyi Senyap',
      btnReplayAudio: 'Dengar Semula',
      trayHeading: 'Seret pakaian yang betul ke watak!',
      tryAgain: 'Cuba lagi!',
      greatJob: 'Bagus!',
      hintActive: 'Petunjuk: Cuba pakaian yang bercahaya!',
      missionBadge: 'Misi',
      cluePrefix: 'Perayaan:',
      revealYay: 'Tahniah! Stiker Baharu Dibuka!',
      revealCommunityLabel: 'Kaum',
      revealCelebrationLabel: 'Perayaan',
      revealFactLabel: 'Tahukah Kamu?',
      btnListen: 'Dengar',
      btnNext: 'Seterusnya',
      btnFinishToStickers: 'Lihat Buku Stiker!',
      stickerBookTitle: 'Buku Stiker Saya',
      stickerBookSubtitle: 'Tekan stiker berwarna untuk dengar nama pakaian dan perayaannya!',
      stickerProgress: '{count} daripada 6 stiker dibuka',
      stickerLocked: 'Belum dibuka',
      stickerTapListen: 'Tekan untuk dengar',
      btnBackPlay: 'Sambung Main',
      btnReset: 'Set Semula',
      resetConfirmTitle: 'Set semula semua stiker?',
      resetConfirmBody: 'Semua stiker yang dikumpul akan dipadamkan supaya kamu boleh main dari mula.',
      btnCancel: 'Batal',
      btnConfirmReset: 'Ya, Set Semula',
      allUnlockedBanner: 'Hebat! Kamu sudah kumpul semua 6 stiker!'
    },
    bi: {
      appTitle: 'Malaysian Traditional Outfits',
      appSubtitle: "Let's discover and dress up in Malaysia's traditional outfits!",
      skinToneLabel: 'Choose character skin tone:',
      btnStart: 'Start!',
      btnStickerBook: 'Sticker Book',
      btnHome: 'Home',
      btnSoundOn: 'Sound On',
      btnSoundOff: 'Sound Muted',
      btnReplayAudio: 'Replay Audio',
      trayHeading: 'Drag the right clothes onto the character!',
      tryAgain: 'Try again!',
      greatJob: 'Great job!',
      hintActive: 'Hint: Try the glowing clothes!',
      missionBadge: 'Mission',
      cluePrefix: 'Festival:',
      revealYay: 'Hooray! New Sticker Unlocked!',
      revealCommunityLabel: 'Community',
      revealCelebrationLabel: 'Celebration',
      revealFactLabel: 'Fun Fact',
      btnListen: 'Listen',
      btnNext: 'Next',
      btnFinishToStickers: 'Open Sticker Book!',
      stickerBookTitle: 'My Sticker Book',
      stickerBookSubtitle: 'Tap any unlocked sticker to hear its outfit name and celebration!',
      stickerProgress: '{count} of 6 stickers unlocked',
      stickerLocked: 'Locked',
      stickerTapListen: 'Tap to listen',
      btnBackPlay: 'Keep Playing',
      btnReset: 'Reset',
      resetConfirmTitle: 'Reset all stickers?',
      resetConfirmBody: 'All collected stickers will be cleared so you can play again from the start.',
      btnCancel: 'Cancel',
      btnConfirmReset: 'Yes, Reset',
      allUnlockedBanner: 'Awesome! You collected all 6 stickers!'
    }
  };

  function getMissionById(id) {
    return MISSIONS.find(function (m) { return m.id === id; }) || MISSIONS[0];
  }

  function getPieceById(id) {
    return PIECES[id] || null;
  }

  function getSkinToneById(id) {
    return SKIN_TONES.find(function (s) { return s.id === id; }) || SKIN_TONES[1];
  }

  /**
   * Returns ALL required pieces for the mission PLUS 2–3 shuffled distractors
   * strictly chosen from OTHER outfits of the SAME gender.
   */
  function buildTrayForMission(mission) {
    var requiredSet = {};
    mission.requiredPieces.forEach(function (id) {
      requiredSet[id] = true;
    });

    // Gather strictly same-gender distractors not belonging to this mission
    var sameGenderPool = Object.keys(PIECES)
      .map(function (key) { return PIECES[key]; })
      .filter(function (piece) {
        return piece.gender === mission.gender && !requiredSet[piece.id];
      });

    // Shuffle pool using Fisher-Yates
    var shuffledPool = shuffleArray(sameGenderPool);
    var count = Math.min(mission.distractorCount || 2, shuffledPool.length);
    var distractors = shuffledPool.slice(0, count);

    var requiredObjects = mission.requiredPieces.map(function (id) {
      return PIECES[id];
    });

    return shuffleArray(requiredObjects.concat(distractors));
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  window.AppData = {
    SKIN_TONES: SKIN_TONES,
    PIECES: PIECES,
    MISSIONS: MISSIONS,
    UI_STRINGS: UI_STRINGS,
    getMissionById: getMissionById,
    getPieceById: getPieceById,
    getSkinToneById: getSkinToneById,
    buildTrayForMission: buildTrayForMission
  };
})();
