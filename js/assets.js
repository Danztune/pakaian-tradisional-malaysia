/* ==========================================================================
   assets.js — Aligned 1000x1000 SVG Placeholders + 1-Flag PNG Swap Engine
   ========================================================================== */

// CRITICAL SWAP FLAG:
// Set to `true` to load custom 1000x1000 transparent PNGs from assets/images/
window.USE_PNG_ASSETS = true;

(function () {
  'use strict';

  var svgUidCounter = 0;
  function nextUid() {
    svgUidCounter += 1;
    return 'u' + svgUidCounter;
  }

  var OUTLINE = '#3B2F2F';

  /**
   * Shared base body + face in exact 1000x1000 coordinate frame.
   * Both boy and girl share identical body anchor coordinates so every
   * traditional outfit piece aligns cleanly at (0, 0).
   */
  function getBaseSvgMarkup(gender, skinTone) {
    var skin = skinTone ? skinTone.base : '#DCA074';
    var shade = skinTone ? skinTone.shade : '#C18255';
    var blush = skinTone ? skinTone.blush : '#E4827C';
    var isGirl = gender === 'girl';

    var hairBack = isGirl
      ? '<path d="M 378 260 C 370 175 424 128 500 128 C 576 128 630 175 622 260 C 626 320 618 362 595 382 C 572 396 540 390 500 390 C 460 390 428 396 405 382 C 382 362 374 320 378 260 Z" fill="#2F2323" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />'
      : '';

    var hairFront = isGirl
      ? '<path d="M 390 245 C 392 170 438 134 500 134 C 562 134 608 170 610 245 C 588 214 552 198 518 196 C 504 208 488 216 468 214 C 446 212 414 218 390 245 Z" fill="#2F2323" stroke="' + OUTLINE + '" stroke-width="6" stroke-linejoin="round" />' +
        '<path d="M 435 162 Q 478 145 524 156" fill="none" stroke="#4D3D3D" stroke-width="7" stroke-linecap="round" opacity="0.65" />'
      : '<path d="M 388 252 C 384 176 432 134 500 134 C 568 134 616 176 612 252 C 598 225 586 205 568 196 C 546 212 508 212 480 200 C 458 216 422 216 388 252 Z" fill="#2F2323" stroke="' + OUTLINE + '" stroke-width="6" stroke-linejoin="round" />' +
        '<path d="M 442 158 Q 486 142 532 154" fill="none" stroke="#4D3D3D" stroke-width="7" stroke-linecap="round" opacity="0.65" />';

    var eyelashes = isGirl
      ? '<path d="M 435 256 L 427 250 M 565 256 L 573 250" stroke="' + OUTLINE + '" stroke-width="5" stroke-linecap="round" />'
      : '';

    return [
      '<svg class="layer-svg base-svg" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      '  <!-- Soft Ground Shadow -->',
      '  <ellipse cx="500" cy="918" rx="145" ry="18" fill="rgba(74, 58, 45, 0.14)" />',

      '  <!-- Girl Back Hair Layer -->',
      '  ' + hairBack,

      '  <!-- Legs -->',
      '  <g class="char-legs">',
      '    <rect x="430" y="645" width="52" height="220" rx="24" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '    <rect x="518" y="645" width="52" height="220" rx="24" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '    <!-- Socks -->',
      '    <rect x="430" y="832" width="52" height="42" rx="10" fill="#FFFFFF" stroke="' + OUTLINE + '" stroke-width="6" />',
      '    <rect x="518" y="832" width="52" height="42" rx="10" fill="#FFFFFF" stroke="' + OUTLINE + '" stroke-width="6" />',
      '    <!-- Comfy Rounded Shoes -->',
      '    <path d="M 426 866 C 406 868 398 886 402 904 C 405 914 422 916 456 916 C 482 916 490 908 488 892 C 486 876 476 866 456 866 Z" fill="#5D7B9D" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
      '    <path d="M 574 866 C 594 868 602 886 598 904 C 595 914 578 916 544 916 C 518 916 510 908 512 892 C 514 876 524 866 544 866 Z" fill="#5D7B9D" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
      '    <path d="M 412 904 Q 446 912 482 904" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />',
      '    <path d="M 518 904 Q 554 912 588 904" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />',
      '  </g>',

      '  <!-- Arms & Hands (gentle relaxed A-pose) -->',
      '  <g class="char-arms">',
      '    <!-- Left Arm -->',
      '    <path d="M 404 452 L 336 606" stroke="' + OUTLINE + '" stroke-width="50" stroke-linecap="round" />',
      '    <path d="M 404 452 L 336 606" stroke="' + skin + '" stroke-width="36" stroke-linecap="round" />',
      '    <circle cx="328" cy="622" r="24" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '    <circle cx="348" cy="614" r="10" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="5" />',
      '    <!-- Right Arm -->',
      '    <path d="M 596 452 L 664 606" stroke="' + OUTLINE + '" stroke-width="50" stroke-linecap="round" />',
      '    <path d="M 596 452 L 664 606" stroke="' + skin + '" stroke-width="36" stroke-linecap="round" />',
      '    <circle cx="672" cy="622" r="24" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '    <circle cx="652" cy="614" r="10" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="5" />',
      '  </g>',

      '  <!-- Modest Starter Cotton Tee & Shorts (covered cleanly by all outfits) -->',
      '  <g class="char-starter-clothes">',
      '    <!-- Starter Shorts -->',
      '    <path d="M 416 588 L 584 588 L 594 686 C 594 694 586 698 576 698 L 516 698 L 500 650 L 484 698 L 424 698 C 414 698 406 694 406 686 Z" fill="#9EC5E8" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
      '    <!-- Starter Short-Sleeve Tee -->',
      '    <path d="M 414 416 C 436 410 564 410 586 416 L 622 458 L 598 494 L 586 482 L 590 598 C 590 606 582 610 572 610 L 428 610 C 418 610 410 606 410 598 L 414 482 L 402 494 L 378 458 Z" fill="#FFFDF8" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
      '    <path d="M 468 416 Q 500 442 532 416" fill="none" stroke="#D9E6F2" stroke-width="7" stroke-linecap="round" />',
      '    <!-- Tiny Friendly Star on Starter Shirt -->',
      '    <path d="M 500 486 L 507 501 L 524 503 L 511 514 L 515 530 L 500 522 L 485 530 L 489 514 L 476 503 L 493 501 Z" fill="#FFD166" stroke="#E0A82E" stroke-width="3" stroke-linejoin="round" />',
      '  </g>',

      '  <!-- Neck -->',
      '  <rect x="474" y="366" width="52" height="58" rx="22" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '  <path d="M 477 386 Q 500 402 523 386" fill="none" stroke="' + shade + '" stroke-width="8" stroke-linecap="round" opacity="0.6" />',

      '  <!-- Ears -->',
      '  <ellipse cx="388" cy="276" rx="18" ry="24" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '  <ellipse cx="612" cy="276" rx="18" ry="24" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',
      '  <path d="M 386 270 Q 380 278 386 286" fill="none" stroke="' + shade + '" stroke-width="4" stroke-linecap="round" />',
      '  <path d="M 614 270 Q 620 278 614 286" fill="none" stroke="' + shade + '" stroke-width="4" stroke-linecap="round" />',

      '  <!-- Head -->',
      '  <ellipse cx="500" cy="266" rx="112" ry="116" fill="' + skin + '" stroke="' + OUTLINE + '" stroke-width="7" />',

      '  <!-- Rosy Cheeks -->',
      '  <ellipse cx="428" cy="296" rx="20" ry="12" fill="' + blush + '" opacity="0.48" />',
      '  <ellipse cx="572" cy="296" rx="20" ry="12" fill="' + blush + '" opacity="0.48" />',

      '  <!-- Eyebrows -->',
      '  <path d="M 436 232 Q 456 220 474 230" fill="none" stroke="#3A2B2B" stroke-width="6" stroke-linecap="round" />',
      '  <path d="M 526 230 Q 544 220 564 232" fill="none" stroke="#3A2B2B" stroke-width="6" stroke-linecap="round" />',

      '  <!-- Eyes (Animated Blink Group) -->',
      '  <g class="char-eyes">',
      '    ' + eyelashes,
      '    <ellipse cx="456" cy="266" rx="15" ry="18" fill="#2A1F1F" />',
      '    <circle cx="451" cy="259" r="5.5" fill="#FFFFFF" />',
      '    <circle cx="461" cy="272" r="2.5" fill="#FFFFFF" opacity="0.8" />',
      '    <ellipse cx="544" cy="266" rx="15" ry="18" fill="#2A1F1F" />',
      '    <circle cx="539" cy="259" r="5.5" fill="#FFFFFF" />',
      '    <circle cx="549" cy="272" r="2.5" fill="#FFFFFF" opacity="0.8" />',
      '  </g>',

      '  <!-- Cute Nose & Happy Smile -->',
      '  <path d="M 495 286 Q 500 293 506 286" fill="none" stroke="' + shade + '" stroke-width="5" stroke-linecap="round" />',
      '  <path d="M 468 312 Q 500 344 532 312" fill="none" stroke="' + OUTLINE + '" stroke-width="6.5" stroke-linecap="round" />',

      '  <!-- Front Hair -->',
      '  ' + hairFront,
      '</svg>'
    ].join('\n');
  }

  /**
   * Returns exact 1000x1000 aligned SVG artwork for each of the 14 outfit pieces.
   * Uses unique pattern IDs per render to avoid SVG defs collisions across DOM.
   */
  function getPieceSvgInner(pieceId, uid) {
    switch (pieceId) {
      /* ==================== 1. BAJU MELAYU (BOY) ==================== */
      case 'baju_melayu_top':
        return [
          '  <!-- Matching Emerald Trousers -->',
          '  <path d="M 414 636 L 586 636 L 594 868 C 594 876 586 880 574 880 L 520 880 C 512 880 508 874 508 866 L 500 726 L 492 866 C 492 874 488 880 480 880 L 426 880 C 414 880 406 876 406 868 Z" fill="#17876D" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 450 660 L 444 866 M 550 660 L 556 866" stroke="#106954" stroke-width="4" stroke-linecap="round" opacity="0.5" />',

          '  <!-- Long Sleeves (covering arms cleanly to wrists) -->',
          '  <path d="M 412 414 L 376 426 L 316 588 C 314 596 318 604 328 608 L 358 618 C 366 620 374 616 376 606 L 418 494 Z" fill="#1EA082" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 588 414 L 624 426 L 684 588 C 686 596 682 604 672 608 L 642 618 C 634 620 626 616 624 606 L 582 494 Z" fill="#1EA082" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Baju Melayu Tunic Body -->',
          '  <path d="M 408 412 C 436 402 564 402 592 412 L 604 662 C 604 672 596 678 584 678 L 416 678 C 404 678 396 672 396 662 Z" fill="#1EA082" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Cekak Musang Mandarin Collar & Placket -->',
          '  <path d="M 464 390 C 482 384 518 384 536 390 L 542 418 C 520 426 480 426 458 418 Z" fill="#147961" stroke="' + OUTLINE + '" stroke-width="6.5" stroke-linejoin="round" />',
          '  <rect x="490" y="420" width="20" height="110" rx="8" fill="#147961" stroke="' + OUTLINE + '" stroke-width="5" />',
          '  <!-- 5 Gold Baju Melayu Buttons (Butang Baju Melayu) -->',
          '  <circle cx="500" cy="404" r="6" fill="#FFD166" stroke="#B7791F" stroke-width="2.5" />',
          '  <circle cx="500" cy="436" r="5.5" fill="#FFD166" stroke="#B7791F" stroke-width="2.5" />',
          '  <circle cx="500" cy="462" r="5.5" fill="#FFD166" stroke="#B7791F" stroke-width="2.5" />',
          '  <circle cx="500" cy="488" r="5.5" fill="#FFD166" stroke="#B7791F" stroke-width="2.5" />',
          '  <circle cx="500" cy="514" r="5.5" fill="#FFD166" stroke="#B7791F" stroke-width="2.5" />',

          '  <!-- Traditional Front Pockets -->',
          '  <rect x="524" y="458" width="44" height="42" rx="8" fill="#17876D" stroke="#0F5F4C" stroke-width="4" />',
          '  <rect x="424" y="582" width="52" height="54" rx="10" fill="#17876D" stroke="#0F5F4C" stroke-width="4" />',
          '  <rect x="524" y="582" width="52" height="54" rx="10" fill="#17876D" stroke="#0F5F4C" stroke-width="4" />'
        ].join('\n');

      case 'baju_melayu_sampin':
        return [
          '  <defs>',
          '    <pattern id="sampin_' + uid + '" width="32" height="32" patternUnits="userSpaceOnUse">',
          '      <rect width="32" height="32" fill="#0F6B54" />',
          '      <rect width="16" height="16" fill="#168368" />',
          '      <rect x="16" y="16" width="16" height="16" fill="#168368" />',
          '      <path d="M 16 2 L 30 16 L 16 30 L 2 16 Z" fill="none" stroke="#F6C94E" stroke-width="2.5" />',
          '      <circle cx="16" cy="16" r="3.5" fill="#FFE082" />',
          '    </pattern>',
          '  </defs>',
          '  <!-- Woven Checkered Songket Sampin -->',
          '  <path d="M 398 574 L 602 574 L 614 720 C 614 728 606 734 596 734 L 404 734 C 394 734 386 728 386 720 Z" fill="url(#sampin_' + uid + ')" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Center Decorative Songket Panel (Kepala Sampin) -->',
          '  <rect x="470" y="588" width="60" height="142" fill="#E9B43B" opacity="0.28" />',
          '  <path d="M 472 590 L 472 732 M 528 590 L 528 732" stroke="#FFD76A" stroke-width="4.5" />',
          '  <!-- Folded Waistband -->',
          '  <rect x="394" y="566" width="212" height="30" rx="12" fill="#F2BE42" stroke="' + OUTLINE + '" stroke-width="6.5" />',
          '  <path d="M 412 581 L 588 581" stroke="#B7791F" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round" />',
          '  <!-- Gold Border Trim at Bottom -->',
          '  <rect x="392" y="712" width="216" height="18" rx="6" fill="#F2BE42" stroke="' + OUTLINE + '" stroke-width="5" />'
        ].join('\n');

      case 'baju_melayu_songkok':
        return [
          '  <defs>',
          '    <linearGradient id="songkok_' + uid + '" x1="0" y1="0" x2="1" y2="0">',
          '      <stop offset="0%" stop-color="#1A1A22" />',
          '      <stop offset="38%" stop-color="#353644" />',
          '      <stop offset="72%" stop-color="#1E1E28" />',
          '      <stop offset="100%" stop-color="#121218" />',
          '    </linearGradient>',
          '  </defs>',
          '  <!-- Classic Black Velvet Songkok Cap -->',
          '  <path d="M 398 196 L 414 108 C 417 94 432 88 456 92 C 478 96 522 96 544 92 C 568 88 583 94 586 108 L 602 196 C 556 180 444 180 398 196 Z" fill="url(#songkok_' + uid + ')" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Soft Velvet Top Crease & Subtle Gold Rim Line -->',
          '  <path d="M 428 112 Q 500 124 572 112" fill="none" stroke="#535568" stroke-width="5" stroke-linecap="round" opacity="0.7" />',
          '  <path d="M 405 186 Q 500 172 595 186" fill="none" stroke="#D9A84E" stroke-width="4" stroke-linecap="round" opacity="0.75" />'
        ].join('\n');

      /* ==================== 2. BAJU KURUNG (GIRL) ==================== */
      case 'baju_kurung_skirt':
        return [
          '  <defs>',
          '    <pattern id="kurung_skirt_' + uid + '" width="36" height="36" patternUnits="userSpaceOnUse">',
          '      <rect width="36" height="36" fill="#8C3B9E" />',
          '      <circle cx="18" cy="18" r="4" fill="#FFD166" opacity="0.8" />',
          '      <circle cx="18" cy="10" r="2.2" fill="#F9B5D0" opacity="0.75" />',
          '      <circle cx="18" cy="26" r="2.2" fill="#F9B5D0" opacity="0.75" />',
          '      <circle cx="10" cy="18" r="2.2" fill="#F9B5D0" opacity="0.75" />',
          '      <circle cx="26" cy="18" r="2.2" fill="#F9B5D0" opacity="0.75" />',
          '    </pattern>',
          '  </defs>',
          '  <!-- Ankle-Length Kain Kurung Skirt with Side Pleats (Susun Tepi) -->',
          '  <path d="M 404 578 L 596 578 L 622 868 C 623 876 616 882 606 882 L 394 882 C 384 882 377 876 378 868 Z" fill="url(#kurung_skirt_' + uid + ')" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Side Pleat Lines -->',
          '  <path d="M 432 586 L 418 874 M 454 586 L 446 874" stroke="#5F226D" stroke-width="5" stroke-linecap="round" opacity="0.75" />',
          '  <!-- Woven Gold Songket Hem Band -->',
          '  <path d="M 384 836 L 616 836 L 620 874 L 380 874 Z" fill="#F2BC41" stroke="' + OUTLINE + '" stroke-width="5" />',
          '  <path d="M 392 855 L 608 855" stroke="#8C3B9E" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round" />'
        ].join('\n');

      case 'baju_kurung_top':
        return [
          '  <!-- Long Sleeves -->',
          '  <path d="M 412 414 L 376 428 L 316 588 C 314 596 318 604 328 608 L 358 618 C 366 620 374 616 376 606 L 416 498 Z" fill="#EC6B9E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 588 414 L 624 428 L 684 588 C 686 596 682 604 672 608 L 642 618 C 634 620 626 616 624 606 L 584 498 Z" fill="#EC6B9E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Gold Sleeve Cuff Trim -->',
          '  <path d="M 324 584 L 370 598" stroke="#FFD166" stroke-width="9" stroke-linecap="round" />',
          '  <path d="M 676 584 L 630 598" stroke="#FFD166" stroke-width="9" stroke-linecap="round" />',

          '  <!-- Loose Graceful Baju Kurung Tunic -->',
          '  <path d="M 408 412 C 440 402 560 402 592 412 L 614 706 C 615 716 608 722 596 722 L 404 722 C 392 722 385 716 386 706 Z" fill="#EC6B9E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Teluk Belanga Neckline & Kerongsang Brooch -->',
          '  <path d="M 468 412 Q 500 442 532 412" fill="none" stroke="#C44278" stroke-width="8" stroke-linecap="round" />',
          '  <path d="M 500 434 L 500 462" stroke="#C44278" stroke-width="6" stroke-linecap="round" />',
          '  <circle cx="500" cy="442" r="9" fill="#FFD166" stroke="#B7791F" stroke-width="3" />',
          '  <circle cx="500" cy="442" r="3.5" fill="#FFF7D6" />',

          '  <!-- Subtle Golden Floral Motifs & Hem Border -->',
          '  <path d="M 390 694 L 610 694" stroke="#FFD166" stroke-width="9" stroke-linecap="round" />',
          '  <circle cx="442" cy="542" r="6" fill="#FFE082" opacity="0.85" />',
          '  <circle cx="558" cy="542" r="6" fill="#FFE082" opacity="0.85" />',
          '  <circle cx="430" cy="636" r="6" fill="#FFE082" opacity="0.85" />',
          '  <circle cx="500" cy="642" r="6" fill="#FFE082" opacity="0.85" />',
          '  <circle cx="570" cy="636" r="6" fill="#FFE082" opacity="0.85" />'
        ].join('\n');

      case 'baju_kurung_tudung':
        return [
          '  <!-- Graceful Tudung (Headscarf) framing the face cleanly with open face cutout -->',
          '  <path fill-rule="evenodd" d="M 500 122 C 414 122 362 184 366 276 C 368 338 386 382 378 440 C 374 472 396 518 500 524 C 604 518 626 472 622 440 C 614 382 632 338 634 276 C 638 184 586 122 500 122 Z M 500 184 C 440 184 398 224 398 278 C 398 334 440 378 500 378 C 560 378 602 334 602 278 C 602 224 560 184 500 184 Z" fill="#F9B5D0" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Soft Inner Awning Band -->',
          '  <path d="M 402 260 C 406 202 448 176 500 176 C 552 176 594 202 598 260 C 578 216 544 196 500 196 C 456 196 422 216 402 260 Z" fill="#F28FB8" opacity="0.85" />',
          '  <!-- Gentle Drape Folds & Cute Chin Brooch -->',
          '  <path d="M 416 410 Q 500 456 584 410" fill="none" stroke="#E07CA5" stroke-width="5.5" stroke-linecap="round" />',
          '  <path d="M 430 462 Q 500 494 570 462" fill="none" stroke="#E07CA5" stroke-width="5" stroke-linecap="round" opacity="0.8" />',
          '  <circle cx="500" cy="390" r="9" fill="#FFD166" stroke="#B7791F" stroke-width="3" />',
          '  <circle cx="500" cy="390" r="3.5" fill="#FFFFFF" />'
        ].join('\n');

      /* ==================== 3. SAMFU (BOY) ==================== */
      case 'samfu_pants':
        return [
          '  <!-- Classic Dark Navy Samfu Trousers -->',
          '  <path d="M 412 586 L 588 586 L 596 866 C 596 875 588 880 576 880 L 520 880 C 512 880 508 874 508 866 L 500 716 L 492 866 C 492 874 488 880 480 880 L 424 880 C 412 880 404 875 404 866 Z" fill="#2A3B5C" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Neat Folded Ankle Cuffs -->',
          '  <rect x="406" y="852" width="84" height="24" rx="8" fill="#1F2D47" stroke="' + OUTLINE + '" stroke-width="5" />',
          '  <rect x="510" y="852" width="84" height="24" rx="8" fill="#1F2D47" stroke="' + OUTLINE + '" stroke-width="5" />',
          '  <path d="M 414 864 L 482 864 M 518 864 L 586 864" stroke="#E8B84B" stroke-width="3.5" stroke-linecap="round" />'
        ].join('\n');

      case 'samfu_top':
        return [
          '  <!-- Long Red Tang/Samfu Sleeves with Gold Trim -->',
          '  <path d="M 412 412 L 376 426 L 316 588 C 314 596 318 604 328 608 L 358 618 C 366 620 374 616 376 606 L 418 494 Z" fill="#D9383A" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 588 412 L 624 426 L 684 588 C 686 596 682 604 672 608 L 642 618 C 634 620 626 616 624 606 L 582 494 Z" fill="#D9383A" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 324 582 L 370 598" stroke="#F6C94E" stroke-width="10" stroke-linecap="round" />',
          '  <path d="M 676 582 L 630 598" stroke="#F6C94E" stroke-width="10" stroke-linecap="round" />',

          '  <!-- Crimson Red Samfu Jacket Body -->',
          '  <path d="M 406 412 C 436 402 564 402 594 412 L 606 654 C 606 664 598 670 586 670 L 414 670 C 402 670 394 664 394 654 Z" fill="#D9383A" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Subtle Auspicious Gold Medallion Circles -->',
          '  <circle cx="444" cy="516" r="22" fill="none" stroke="#F6C94E" stroke-width="3.5" opacity="0.55" />',
          '  <circle cx="444" cy="516" r="11" fill="none" stroke="#F6C94E" stroke-width="2.5" opacity="0.55" />',
          '  <circle cx="556" cy="516" r="22" fill="none" stroke="#F6C94E" stroke-width="3.5" opacity="0.55" />',
          '  <circle cx="556" cy="516" r="11" fill="none" stroke="#F6C94E" stroke-width="2.5" opacity="0.55" />',

          '  <!-- Mandarin Collar & Diagonal/Center Gold Piping -->',
          '  <path d="M 464 388 C 484 382 516 382 536 388 L 542 418 C 520 426 480 426 458 418 Z" fill="#B62426" stroke="' + OUTLINE + '" stroke-width="6.5" stroke-linejoin="round" />',
          '  <path d="M 464 416 Q 500 424 536 416" fill="none" stroke="#F6C94E" stroke-width="4.5" />',
          '  <path d="M 500 422 L 500 666" stroke="#9C1D1F" stroke-width="5" />',

          '  <!-- Traditional Chinese Frog Buttons (Pankou) -->',
          '  <g stroke="#F6C94E" stroke-width="6" stroke-linecap="round" fill="none">',
          '    <path d="M 474 452 L 526 452" /><circle cx="500" cy="452" r="5" fill="#F6C94E" />',
          '    <path d="M 474 494 L 526 494" /><circle cx="500" cy="494" r="5" fill="#F6C94E" />',
          '    <path d="M 474 536 L 526 536" /><circle cx="500" cy="536" r="5" fill="#F6C94E" />',
          '    <path d="M 474 578 L 526 578" /><circle cx="500" cy="578" r="5" fill="#F6C94E" />',
          '  </g>',
          '  <!-- Gold Hem Piping -->',
          '  <path d="M 400 658 L 600 658" stroke="#F6C94E" stroke-width="6" stroke-linecap="round" />'
        ].join('\n');

      /* ==================== 4. CHEONGSAM (GIRL) ==================== */
      case 'cheongsam_dress':
        return [
          '  <!-- Festive Cap Sleeves (fully covering starter tee sleeves) -->',
          '  <path d="M 414 410 L 364 460 L 396 504 L 422 482 Z" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 586 410 L 636 460 L 604 504 L 578 482 Z" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Elegant Cheongsam Dress Silhouette with Side Slit Accent -->',
          '  <path d="M 410 412 C 440 402 560 402 590 412 L 584 568 C 584 592 606 660 612 824 C 612 834 604 840 594 840 L 406 840 C 396 840 388 834 388 824 C 394 660 416 592 416 568 Z" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Mandarin Collar -->',
          '  <path d="M 464 388 C 484 382 516 382 536 388 L 542 418 C 520 426 480 426 458 418 Z" fill="#C42B37" stroke="' + OUTLINE + '" stroke-width="6.5" stroke-linejoin="round" />',

          '  <!-- Signature Curved Diagonal Overlap & Gold Piping -->',
          '  <path d="M 500 422 C 534 426 562 446 574 476 L 576 520" fill="none" stroke="#F8CE5C" stroke-width="7" stroke-linecap="round" />',
          '  <path d="M 464 416 Q 500 424 536 416" fill="none" stroke="#F8CE5C" stroke-width="4.5" />',
          '  <!-- Diagonal Frog Buttons (Pankou) -->',
          '  <g stroke="#F8CE5C" stroke-width="5.5" stroke-linecap="round">',
          '    <path d="M 504 426 L 520 416" /><circle cx="512" cy="421" r="4.5" fill="#F8CE5C" />',
          '    <path d="M 532 438 L 548 430" /><circle cx="540" cy="434" r="4.5" fill="#F8CE5C" />',
          '    <path d="M 556 460 L 574 456" /><circle cx="565" cy="458" r="4.5" fill="#F8CE5C" />',
          '  </g>',

          '  <!-- Golden Plum Blossom Motifs -->',
          '  <g fill="#FFE082">',
          '    <circle cx="456" cy="542" r="8" /><circle cx="445" cy="536" r="5.5" /><circle cx="467" cy="536" r="5.5" /><circle cx="449" cy="552" r="5.5" /><circle cx="463" cy="552" r="5.5" /><circle cx="456" cy="542" r="4" fill="#E33E4A" />',
          '    <circle cx="542" cy="656" r="9" /><circle cx="530" cy="649" r="6" /><circle cx="554" cy="649" r="6" /><circle cx="534" cy="666" r="6" /><circle cx="550" cy="666" r="6" /><circle cx="542" cy="656" r="4.5" fill="#E33E4A" />',
          '    <circle cx="452" cy="744" r="8" /><circle cx="441" cy="738" r="5.5" /><circle cx="463" cy="738" r="5.5" /><circle cx="445" cy="754" r="5.5" /><circle cx="459" cy="754" r="5.5" /><circle cx="452" cy="744" r="4" fill="#E33E4A" />',
          '  </g>',
          '  <!-- Gold Trim at Sleeves & Hem -->',
          '  <path d="M 374 458 L 395 490 M 626 458 L 605 490" stroke="#F8CE5C" stroke-width="6" stroke-linecap="round" />',
          '  <path d="M 396 826 L 604 826" stroke="#F8CE5C" stroke-width="7" stroke-linecap="round" />'
        ].join('\n');

      case 'cheongsam_hair':
        return [
          '  <!-- Left Festive Red & Gold Hair Ribbon + Bun Cover -->',
          '  <g>',
          '    <path d="M 380 202 Q 350 248 340 286 L 358 278 L 368 292 Q 378 248 394 206 Z" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="5.5" stroke-linejoin="round" />',
          '    <circle cx="386" cy="176" r="32" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="6.5" />',
          '    <path d="M 360 162 Q 386 146 410 164 M 362 188 Q 386 202 408 186" fill="none" stroke="#F8CE5C" stroke-width="4.5" stroke-linecap="round" />',
          '    <!-- Bow Loops -->',
          '    <ellipse cx="358" cy="198" rx="22" ry="13" transform="rotate(-24 358 198)" fill="#F24C58" stroke="' + OUTLINE + '" stroke-width="5.5" />',
          '    <ellipse cx="404" cy="196" rx="20" ry="12" transform="rotate(24 404 196)" fill="#F24C58" stroke="' + OUTLINE + '" stroke-width="5.5" />',
          '    <circle cx="382" cy="196" r="9.5" fill="#FFD166" stroke="' + OUTLINE + '" stroke-width="4.5" />',
          '  </g>',
          '  <!-- Right Festive Red & Gold Hair Ribbon + Bun Cover -->',
          '  <g>',
          '    <path d="M 620 202 Q 650 248 660 286 L 642 278 L 632 292 Q 622 248 606 206 Z" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="5.5" stroke-linejoin="round" />',
          '    <circle cx="614" cy="176" r="32" fill="#E33E4A" stroke="' + OUTLINE + '" stroke-width="6.5" />',
          '    <path d="M 590 164 Q 614 146 640 162 M 592 186 Q 614 202 638 188" fill="none" stroke="#F8CE5C" stroke-width="4.5" stroke-linecap="round" />',
          '    <!-- Bow Loops -->',
          '    <ellipse cx="642" cy="198" rx="22" ry="13" transform="rotate(24 642 198)" fill="#F24C58" stroke="' + OUTLINE + '" stroke-width="5.5" />',
          '    <ellipse cx="596" cy="196" rx="20" ry="12" transform="rotate(-24 596 196)" fill="#F24C58" stroke="' + OUTLINE + '" stroke-width="5.5" />',
          '    <circle cx="618" cy="196" r="9.5" fill="#FFD166" stroke="' + OUTLINE + '" stroke-width="4.5" />',
          '  </g>'
        ].join('\n');

      /* ==================== 5. KURTA / JIPPA (BOY) ==================== */
      case 'kurta_pants':
        return [
          '  <!-- Ivory Cream Kurta Pajama Trousers -->',
          '  <path d="M 412 586 L 588 586 L 594 868 C 594 876 586 880 574 880 L 520 880 C 512 880 508 874 508 866 L 500 718 L 492 866 C 492 874 488 880 480 880 L 426 880 C 414 880 406 876 406 868 Z" fill="#FFF7E4" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Warm Gold Zari Ankle Border -->',
          '  <path d="M 410 858 L 488 858 M 512 858 L 590 858" stroke="#E09F24" stroke-width="8" stroke-linecap="round" />',
          '  <path d="M 412 845 L 486 845 M 514 845 L 588 845" stroke="#1E8A8A" stroke-width="4" stroke-linecap="round" />'
        ].join('\n');

      case 'kurta_top':
        return [
          '  <!-- Saffron Marigold Long Sleeves -->',
          '  <path d="M 412 412 L 376 426 L 316 588 C 314 596 318 604 328 608 L 358 618 C 366 620 374 616 376 606 L 418 494 Z" fill="#F29E2E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <path d="M 588 412 L 624 426 L 684 588 C 686 596 682 604 672 608 L 642 618 C 634 620 626 616 624 606 L 582 494 Z" fill="#F29E2E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Embroidered Teal & Gold Sleeve Cuffs -->',
          '  <path d="M 324 582 L 370 598" stroke="#187E7E" stroke-width="11" stroke-linecap="round" />',
          '  <path d="M 676 582 L 630 598" stroke="#187E7E" stroke-width="11" stroke-linecap="round" />',

          '  <!-- Long Festive Kurta / Jippa Body with Side Slits -->',
          '  <path d="M 408 412 C 438 402 562 402 592 412 L 610 714 C 610 724 602 730 590 730 L 410 730 C 398 730 390 724 390 714 Z" fill="#F29E2E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',

          '  <!-- Embroidered Mandarin Collar & Ornate Placket -->',
          '  <path d="M 464 388 C 484 382 516 382 536 388 L 542 418 C 520 426 480 426 458 418 Z" fill="#187E7E" stroke="' + OUTLINE + '" stroke-width="6.5" stroke-linejoin="round" />',
          '  <path d="M 480 420 L 520 420 L 520 546 L 500 564 L 480 546 Z" fill="#187E7E" stroke="#FDE293" stroke-width="5" stroke-linejoin="round" />',
          '  <circle cx="500" cy="444" r="5.5" fill="#FFE082" />',
          '  <circle cx="500" cy="474" r="5.5" fill="#FFE082" />',
          '  <circle cx="500" cy="504" r="5.5" fill="#FFE082" />',
          '  <circle cx="500" cy="534" r="5.5" fill="#FFE082" />',

          '  <!-- Festive Diamond Embroidery Along Hem -->',
          '  <rect x="394" y="698" width="212" height="24" rx="6" fill="#187E7E" stroke="' + OUTLINE + '" stroke-width="4.5" />',
          '  <path d="M 412 710 L 424 702 L 436 710 L 424 718 Z M 456 710 L 468 702 L 480 710 L 468 718 Z M 500 710 L 512 702 L 524 710 L 512 718 Z M 544 710 L 556 702 L 568 710 L 556 718 Z" fill="#FFE082" />'
        ].join('\n');

      /* ==================== 6. SARI (GIRL) ==================== */
      case 'sari_base':
        return [
          '  <!-- Short-Sleeved Choli Blouse (Peacock Teal) -->',
          '  <path d="M 412 414 L 366 462 L 392 504 L 414 486 L 412 558 L 588 558 L 586 486 L 608 504 L 634 462 L 588 414 C 556 404 444 404 412 414 Z" fill="#148B8E" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Gold Zari Trim on Blouse Sleeves & Neck -->',
          '  <path d="M 372 462 L 394 496 M 628 462 L 606 496" stroke="#F8CA52" stroke-width="7" stroke-linecap="round" />',
          '  <path d="M 464 412 Q 500 444 536 412" fill="none" stroke="#F8CA52" stroke-width="6" stroke-linecap="round" />',

          '  <!-- Flowing Underskirt / Base Sari Skirt -->',
          '  <path d="M 406 554 L 594 554 L 622 868 C 623 876 616 882 606 882 L 394 882 C 384 882 377 876 378 868 Z" fill="#D4357D" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Rich Gold Zari Bottom Border -->',
          '  <path d="M 384 834 L 616 834 L 620 874 L 380 874 Z" fill="#F8CA52" stroke="' + OUTLINE + '" stroke-width="5" />',
          '  <path d="M 392 854 L 608 854" stroke="#B32264" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round" />'
        ].join('\n');

      case 'sari_drape':
        return [
          '  <!-- Gathered Center Front Sari Pleats -->',
          '  <path d="M 456 556 L 544 556 L 558 874 L 442 874 Z" fill="#EE4B92" stroke="' + OUTLINE + '" stroke-width="6" stroke-linejoin="round" />',
          '  <path d="M 476 562 L 468 868 M 500 562 L 500 868 M 524 562 L 532 868" stroke="#B52567" stroke-width="4.5" stroke-linecap="round" opacity="0.7" />',
          '  <path d="M 444 838 L 556 838 L 558 872 L 442 872 Z" fill="#F8CA52" stroke="' + OUTLINE + '" stroke-width="4.5" />',

          '  <!-- Iconic Diagonal Sari Sash / Pallu Over Left Shoulder -->',
          '  <path d="M 594 560 C 578 594 522 610 462 598 C 436 534 416 472 404 410 C 420 404 448 402 466 408 C 492 470 538 518 594 560 Z" fill="#EE4B92" stroke="' + OUTLINE + '" stroke-width="7" stroke-linejoin="round" />',
          '  <!-- Soft Flowing Pallu Tail Over Left Shoulder -->',
          '  <path d="M 404 410 C 384 446 376 508 386 588 L 434 574 C 424 510 426 458 438 410 Z" fill="#E33C86" stroke="' + OUTLINE + '" stroke-width="6" stroke-linejoin="round" />',

          '  <!-- Shimmering Gold Zari Border Along Diagonal Pallu -->',
          '  <path d="M 456 414 C 484 472 528 518 584 558" fill="none" stroke="#F8CA52" stroke-width="11" stroke-linecap="round" />',
          '  <path d="M 412 418 C 424 478 442 536 468 590" fill="none" stroke="#F8CA52" stroke-width="9" stroke-linecap="round" />',
          '  <path d="M 390 568 L 432 556" stroke="#F8CA52" stroke-width="10" stroke-linecap="round" />',

          '  <!-- Small Sparkle Gold Dots on Drape -->',
          '  <circle cx="468" cy="496" r="4.5" fill="#FFE699" />',
          '  <circle cx="496" cy="534" r="4.5" fill="#FFE699" />',
          '  <circle cx="526" cy="566" r="4.5" fill="#FFE699" />'
        ].join('\n');

      default:
        return '';
    }
  }

  var FESTIVAL_PROP_FILES = {
    raya: 'assets/images/festivals/ketupat.png',
    cny: 'assets/images/festivals/lantern.png',
    deepavali: 'assets/images/festivals/candle.png'
  };

  var preloadedBlinkImages = [];

  function preloadBlinkAssets() {
    if (!window.USE_PNG_ASSETS) return;
    ['boy', 'girl'].forEach(function (gender) {
      var img = new Image();
      img.src = 'assets/images/bases/base_' + gender + '_blink.png';
      preloadedBlinkImages.push(img);
    });
  }

  function getFestivalPropSrc(theme) {
    return FESTIVAL_PROP_FILES[theme] || FESTIVAL_PROP_FILES.raya;
  }

  function renderFestivalPropLayer(theme) {
    return '<img class="festival-prop-img" src="' + getFestivalPropSrc(theme) + '" alt="" draggable="false" />';
  }

  function renderBaseLayer(gender, skinTone, options) {
    var opts = options || {};
    var safeGender = gender === 'girl' ? 'girl' : 'boy';
    if (window.USE_PNG_ASSETS) {
      // Natural painted skin tones on real PNG bases — no CSS tint filter applied.
      // When blinkable, stack *_blink.png at exact (0,0) inside the same base layer
      // so it shares the base z-index strictly beneath all outfit/headwear layers.
      var openImg =
        '<img class="layer-img base-img base-open-img" src="assets/images/bases/base_' +
        safeGender +
        '.png" alt="" draggable="false" />';
      if (opts.blinkable) {
        var blinkImg =
          '<img class="layer-img base-img base-blink-img" src="assets/images/bases/base_' +
          safeGender +
          '_blink.png" alt="" draggable="false" onerror="this.dataset.broken=\'1\';this.style.display=\'none\';" />';
        return openImg + blinkImg;
      }
      return openImg;
    }
    return getBaseSvgMarkup(safeGender, skinTone);
  }

  function renderPieceLayer(pieceId, options) {
    var opts = options || {};
    var isTray = Boolean(opts.isTray);

    if (window.USE_PNG_ASSETS) {
      var cropClass = isTray ? ' tray-piece-img tray-crop--' + pieceId : '';
      return '<img class="layer-img piece-img' + cropClass + '" src="assets/images/outfits/' + pieceId + '.png" alt="" draggable="false" />';
    }

    var pieceData = window.AppData && window.AppData.getPieceById(pieceId);
    var viewBox = isTray && pieceData && pieceData.trayViewBox
      ? pieceData.trayViewBox
      : '0 0 1000 1000';

    var uid = nextUid();
    return [
      '<svg class="layer-svg piece-svg' + (isTray ? ' tray-piece-svg' : '') + '" viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      getPieceSvgInner(pieceId, uid),
      '</svg>'
    ].join('\n');
  }

  /**
   * Festival clue badge art: uses real festive prop PNGs (ketupat / lantern / candle)
   * when USE_PNG_ASSETS is enabled, or crisp inline SVG fallbacks otherwise.
   */
  function getFestivalIconSvg(theme) {
    if (window.USE_PNG_ASSETS) {
      return '<img class="clue-prop-img" src="' + getFestivalPropSrc(theme) + '" alt="" draggable="false" />';
    }
    if (theme === 'raya') {
      return [
        '<svg class="clue-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
        '  <!-- Ketupat Diamond -->',
        '  <path d="M 32 10 L 52 30 L 32 50 L 12 30 Z" fill="#2EB872" stroke="#186A42" stroke-width="3.5" stroke-linejoin="round" />',
        '  <path d="M 22 20 L 42 40 M 42 20 L 22 40" stroke="#F7D358" stroke-width="3" stroke-linecap="round" />',
        '  <!-- Hanging Ribbons -->',
        '  <path d="M 28 50 L 24 58 M 36 50 L 40 58" stroke="#186A42" stroke-width="3.5" stroke-linecap="round" />',
        '  <!-- Little Crescent Moon -->',
        '  <path d="M 52 10 A 9 9 0 1 0 58 22 A 7 7 0 1 1 52 10 Z" fill="#FFB703" />',
        '</svg>'
      ].join('');
    }
    if (theme === 'cny') {
      return [
        '<svg class="clue-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
        '  <line x1="32" y1="6" x2="32" y2="14" stroke="#B7791F" stroke-width="3.5" stroke-linecap="round" />',
        '  <rect x="24" y="13" width="16" height="6" rx="2" fill="#F6C94E" stroke="#9B2226" stroke-width="2.5" />',
        '  <ellipse cx="32" cy="33" rx="19" ry="15" fill="#E63946" stroke="#9B2226" stroke-width="3" />',
        '  <ellipse cx="32" cy="33" rx="9" ry="15" fill="none" stroke="#F6C94E" stroke-width="2.5" />',
        '  <rect x="24" y="46" width="16" height="5" rx="2" fill="#F6C94E" stroke="#9B2226" stroke-width="2.5" />',
        '  <path d="M 32 51 L 32 60 M 27 51 L 25 58 M 37 51 L 39 58" stroke="#F6C94E" stroke-width="3" stroke-linecap="round" />',
        '</svg>'
      ].join('');
    }
    // deepavali — Diya oil lamp
    return [
      '<svg class="clue-svg" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      '  <!-- Warm Glow -->',
      '  <circle cx="32" cy="22" r="14" fill="#FFE082" opacity="0.55" />',
      '  <!-- Flame -->',
      '  <path d="M 32 8 C 39 17 41 24 32 31 C 23 24 25 17 32 8 Z" fill="#FF9F1C" stroke="#D96B00" stroke-width="2.5" />',
      '  <path d="M 32 15 C 35 20 36 24 32 28 C 28 24 29 20 32 15 Z" fill="#FFF3B0" />',
      '  <!-- Clay Lamp Bowl -->',
      '  <path d="M 10 35 C 18 32 46 32 54 35 C 52 48 44 54 32 54 C 20 54 12 48 10 35 Z" fill="#C96F32" stroke="#7F3D14" stroke-width="3" stroke-linejoin="round" />',
      '  <path d="M 18 42 Q 32 48 46 42" fill="none" stroke="#FFD166" stroke-width="3" stroke-linecap="round" />',
      '</svg>'
    ].join('');
  }

  /**
   * Small neutral preview icon for skin tone selector or piece type badge
   */
  function getMiniSwatchFaceSvg(skinTone) {
    return [
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">',
      '  <circle cx="32" cy="32" r="24" fill="' + skinTone.base + '" stroke="' + OUTLINE + '" stroke-width="4" />',
      '  <circle cx="24" cy="29" r="3.2" fill="#2A1F1F" />',
      '  <circle cx="40" cy="29" r="3.2" fill="#2A1F1F" />',
      '  <circle cx="18" cy="35" r="3.8" fill="' + skinTone.blush + '" opacity="0.55" />',
      '  <circle cx="46" cy="35" r="3.8" fill="' + skinTone.blush + '" opacity="0.55" />',
      '  <path d="M 24 38 Q 32 45 40 38" fill="none" stroke="' + OUTLINE + '" stroke-width="3.5" stroke-linecap="round" />',
      '</svg>'
    ].join('');
  }

  window.AppAssets = {
    preloadBlinkAssets: preloadBlinkAssets,
    renderBaseLayer: renderBaseLayer,
    renderPieceLayer: renderPieceLayer,
    renderFestivalPropLayer: renderFestivalPropLayer,
    getFestivalPropSrc: getFestivalPropSrc,
    getFestivalIconSvg: getFestivalIconSvg,
    getMiniSwatchFaceSvg: getMiniSwatchFaceSvg
  };
})();
