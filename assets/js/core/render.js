/**
 * Arithmo-Edge: Modular DOM Render Helpers & Visual System
 * Zero-framework, XSS-safe component rendering, SVG visuals & hero HUD builders
 */
(function (global, doc) {
  "use strict";

  function getFallbackRegistryAsset(key) {
    return {
      id: "28494632",
      theme: "abstract-3d",
      url: "https://images.pexels.com/photos/28494632/pexels-photo-28494632.jpeg?auto=compress&cs=tinysrgb&w=1200",
      alt: "Arithmo-Edge obsidian and Green Shock geometric arena"
    };
  }

  function resolveMediaEntry(imageKey) {
    if (global.AE_IMAGE_REGISTRY && typeof global.AE_IMAGE_REGISTRY.resolve === "function") {
      return global.AE_IMAGE_REGISTRY.resolve(imageKey);
    }
    return getFallbackRegistryAsset(imageKey);
  }

  function resolveAsset(imageKey) {
    return resolveMediaEntry(imageKey).url;
  }

  function buildFallbackSvg(theme, accent) {
    var hex = accentHex(accent || "green");
    if (
      global.AE_IMAGE_REGISTRY &&
      typeof global.AE_IMAGE_REGISTRY.buildFallbackSvg === "function"
    ) {
      return global.AE_IMAGE_REGISTRY.buildFallbackSvg(theme || "abstract-3d", hex);
    }
    return (
      '<svg class="ae-fallback-svg" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="400" height="180" fill="#060913"/>' +
      '<polygon points="200,20 278,64 278,130 200,164 122,130 122,64" fill="rgba(0,255,136,0.1)" stroke="#00ff88" stroke-width="1.8"/>' +
      '<circle cx="200" cy="92" r="14" fill="none" stroke="' + hex + '" stroke-width="1.8"/>' +
      "</svg>"
    );
  }

  function handleImgError(imgEl) {
    if (!imgEl || imgEl.getAttribute("data-ae-fallback-applied") === "1") return;
    imgEl.setAttribute("data-ae-fallback-applied", "1");
    imgEl.style.display = "none";
    imgEl.setAttribute("aria-hidden", "true");
    if (imgEl.parentNode && imgEl.parentNode.classList) {
      imgEl.parentNode.classList.add("ae-media--fallback");
    }
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function accentTextClass(accent) {
    if (accent === "green" || accent === "emerald") return "ae-accent-green";
    if (accent === "violet") return "ae-accent-violet";
    if (accent === "amber") return "ae-accent-amber";
    return "ae-accent-cyan";
  }

  function accentCardClass(accent) {
    if (accent === "violet") return " ae-contest-card--violet";
    if (accent === "amber") return " ae-contest-card--amber";
    return "";
  }

  function sideVisualClass(accent) {
    if (accent === "violet") return " ae-card-visual-side--violet";
    if (accent === "amber") return " ae-card-visual-side--amber";
    if (accent === "cyan") return " ae-card-visual-side--cyan";
    return "";
  }

  function accentHex(accent) {
    if (accent === "violet") return "#a855f7";
    if (accent === "amber") return "#f59e0b";
    if (accent === "cyan") return "#22d3ee";
    return "#00ff88";
  }

  function renderSvgIcon(iconKey, size) {
    var s = size || 20;
    var paths = {
      velocity:
        '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
      proof:
        '<path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path>',
      gauntlet:
        '<path d="M12 2v4"></path><path d="M12 18v4"></path><path d="M4.93 4.93l2.83 2.83"></path><path d="M16.24 16.24l2.83 2.83"></path><path d="M2 12h4"></path><path d="M18 12h4"></path><circle cx="12" cy="12" r="4"></circle>',
      duel:
        '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="3"></circle><line x1="12" y1="3" x2="12" y2="7"></line><line x1="12" y1="17" x2="12" y2="21"></line>',
      link:
        '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
      bot:
        '<rect x="3" y="8" width="18" height="12" rx="3"></rect><circle cx="9" cy="14" r="1.5"></circle><circle cx="15" cy="14" r="1.5"></circle><path d="M12 2v6"></path>',
      trophy:
        '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path>',
      academy:
        '<path d="M3 21h18"></path><path d="M5 21V9l7-4 7 4v12"></path><path d="M9 21v-6h6v6"></path>',
      worldcup:
        '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
      archive:
        '<polygon points="5 3 19 12 5 21 5 3"></polygon><line x1="19" y1="5" x2="19" y2="19"></line>',
      hack:
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9.5 12l2 2 3.5-4"></path>',
      forge:
        '<polygon points="12 2 19 7 19 17 12 22 5 17 5 7 12 2"></polygon><circle cx="12" cy="12" r="3"></circle>',
      shield:
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
      elo:
        '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',
      clock:
        '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
      lock:
        '<rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
      spark:
        '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"></path>',
      curve:
        '<path d="M3 20C8 19 11 10 21 4"></path><circle cx="7" cy="17" r="1.5"></circle><circle cx="14" cy="10" r="1.5"></circle><circle cx="20" cy="4.5" r="1.5"></circle>',
      ladder:
        '<line x1="8" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="16" y2="21"></line><line x1="8" y1="7" x2="16" y2="7"></line><line x1="8" y1="12" x2="16" y2="12"></line><line x1="8" y1="17" x2="16" y2="17"></line>',
      coin:
        '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v10"></path><path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 1.5 5 1.5 5 3a2.5 2.5 0 0 1-5 0"></path>',
      pass:
        '<rect x="2" y="6" width="20" height="12" rx="2.5"></rect><path d="M2 10h20"></path><circle cx="7.5" cy="14.5" r="1.3"></circle><line x1="12" y1="14.5" x2="18" y2="14.5"></line>',
      timeline:
        '<circle cx="6" cy="6" r="2.5"></circle><circle cx="6" cy="18" r="2.5"></circle><line x1="6" y1="8.5" x2="6" y2="15.5"></line><line x1="11" y1="6" x2="21" y2="6"></line><line x1="11" y1="18" x2="21" y2="18"></line>',
      strategy:
        '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',
      faq:
        '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>'
    };
    var body = paths[iconKey] || paths.spark;
    return (
      '<svg width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      "</svg>"
    );
  }

  function getContestMediaInfo(contest) {
    var iconMap = {
      general: "velocity",
      expert: "proof",
      "sunday-mega": "gauntlet",
      "ranked-duel": "duel",
      "url-rival": "link",
      "shadow-bot": "bot",
      championships: "trophy",
      "academy-clashes": "academy",
      "world-cup": "worldcup"
    };
    return {
      imageKey: "home.contest." + contest.id,
      iconKey: iconMap[contest.id] || "spark"
    };
  }

  function renderCardBanner(opts) {
    var o = opts || {};
    var media = resolveMediaEntry(o.imageKey || "home.hero");
    var src = media.url;
    var theme = media.theme || "abstract-3d";
    var alt = o.alt || media.alt || o.badge || "Arithmo-Edge visual banner";
    var cls = "ae-card-banner" + (o.compact ? " ae-card-banner--compact" : "");
    var emblem = o.iconKey
      ? '<span class="ae-card-svg-emblem">' + renderSvgIcon(o.iconKey, 18) + "</span>"
      : "";
    var badgeHtml = o.badge
      ? '<span class="ae-card-banner-badge">' + esc(o.badge) + "</span>"
      : "";
    var tagHtml = o.tag
      ? '<span class="ae-hero-hud-tag">' + esc(o.tag) + "</span>"
      : "";

    return (
      '<div class="' +
      cls +
      '" data-media-theme="' +
      esc(theme) +
      '">' +
      '<div class="ae-media-fallback" aria-hidden="true">' +
      buildFallbackSvg(theme, o.accent || "green") +
      "</div>" +
      '<img class="ae-card-banner-img" src="' +
      esc(src) +
      '" alt="' +
      esc(alt) +
      '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="window.AE_RENDER&&window.AE_RENDER.handleImgError(this)" />' +
      '<div class="ae-card-banner-scrim" aria-hidden="true"></div>' +
      '<div class="ae-card-banner-overlay">' +
      '<div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
      emblem +
      badgeHtml +
      "</div>" +
      tagHtml +
      "</div>" +
      "</div>"
    );
  }

  function renderCardMiniDiagram(kind, accent) {
    var sec = accentHex(accent || "cyan");
    var svgInner = "";
    if (kind === "elo-bars") {
      svgInner =
        '<rect x="6" y="28" width="18" height="10" rx="2" fill="rgba(0,255,136,0.28)" stroke="#00ff88" stroke-width="1"/>' +
        '<rect x="30" y="21" width="18" height="17" rx="2" fill="rgba(0,255,136,0.38)" stroke="#00ff88" stroke-width="1"/>' +
        '<rect x="54" y="14" width="18" height="24" rx="2" fill="rgba(0,255,136,0.5)" stroke="#00ff88" stroke-width="1"/>' +
        '<rect x="78" y="8" width="18" height="30" rx="2" fill="' +
        sec +
        '" fill-opacity="0.35" stroke="' +
        sec +
        '" stroke-width="1"/>' +
        '<rect x="102" y="16" width="18" height="22" rx="2" fill="rgba(0,255,136,0.34)" stroke="#00ff88" stroke-width="1"/>' +
        '<path d="M15 24 L39 17 L63 11 L87 5 L111 13" fill="none" stroke="#00ff88" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="87" cy="5" r="2.5" fill="#00ff88"/>';
    } else if (kind === "bracket-mini") {
      svgInner =
        '<path d="M8 9 H38 V17 H8 M8 31 H38 V23 H8 M38 13 H70 V27 H38 M70 20 H112" fill="none" stroke="#00ff88" stroke-width="1.4" stroke-linecap="round"/>' +
        '<circle cx="38" cy="13" r="2.2" fill="' +
        sec +
        '"/><circle cx="38" cy="27" r="2.2" fill="' +
        sec +
        '"/><circle cx="70" cy="20" r="2.6" fill="#00ff88"/><circle cx="112" cy="20" r="3" fill="' +
        sec +
        '"/>';
    } else if (kind === "pipeline-steps") {
      svgInner =
        '<line x1="12" y1="20" x2="148" y2="20" stroke="rgba(255,255,255,0.14)" stroke-width="1.5"/>' +
        '<line x1="12" y1="20" x2="114" y2="20" stroke="#00ff88" stroke-width="1.8"/>' +
        '<circle cx="16" cy="20" r="5" fill="#060913" stroke="#00ff88" stroke-width="1.8"/>' +
        '<circle cx="48" cy="20" r="5" fill="#060913" stroke="#00ff88" stroke-width="1.8"/>' +
        '<circle cx="80" cy="20" r="5" fill="#060913" stroke="#00ff88" stroke-width="1.8"/>' +
        '<circle cx="112" cy="20" r="5" fill="#060913" stroke="' +
        sec +
        '" stroke-width="1.8"/>' +
        '<circle cx="144" cy="20" r="5" fill="#060913" stroke="rgba(255,255,255,0.3)" stroke-width="1.4"/>';
    } else if (kind === "curve-mini") {
      svgInner =
        '<path d="M6 34 C34 32 54 22 80 16 C106 10 128 7 154 5" fill="none" stroke="#00ff88" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M6 34 C34 32 54 22 80 16 C106 10 128 7 154 5 L154 38 L6 38 Z" fill="rgba(0,255,136,0.12)"/>' +
        '<circle cx="52" cy="24" r="2.5" fill="' +
        sec +
        '"/><circle cx="104" cy="11" r="2.5" fill="#00ff88"/><circle cx="154" cy="5" r="3" fill="#00ff88"/>';
    } else if (kind === "payg-pass") {
      svgInner =
        '<rect x="6" y="7" width="46" height="26" rx="5" fill="rgba(0,255,136,0.1)" stroke="#00ff88" stroke-width="1.4"/>' +
        '<circle cx="29" cy="20" r="7" fill="rgba(0,255,136,0.18)" stroke="' +
        sec +
        '" stroke-width="1.3"/>' +
        '<line x1="58" y1="20" x2="96" y2="20" stroke="' +
        sec +
        '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
        '<rect x="102" y="9" width="52" height="22" rx="4" fill="rgba(255,255,255,0.03)" stroke="' +
        sec +
        '" stroke-width="1.4"/>' +
        '<circle cx="116" cy="20" r="3" fill="#00ff88"/><line x1="125" y1="20" x2="146" y2="20" stroke="#00ff88" stroke-width="1.8" stroke-linecap="round"/>';
    } else if (kind === "tier-pyramid") {
      svgInner =
        '<polygon points="80,4 114,13 46,13" fill="rgba(0,255,136,0.28)" stroke="#00ff88" stroke-width="1.3"/>' +
        '<polygon points="42,16 118,16 126,24 34,24" fill="rgba(0,255,136,0.16)" stroke="' + sec + '" stroke-width="1.2"/>' +
        '<polygon points="30,27 130,27 140,36 20,36" fill="rgba(255,255,255,0.04)" stroke="' + sec + '" stroke-opacity="0.7" stroke-width="1.2"/>' +
        '<circle cx="80" cy="9" r="2" fill="#00ff88"/>';
    } else if (kind === "network-nodes") {
      svgInner =
        '<g stroke="' + sec + '" stroke-opacity="0.55" stroke-width="1.3">' +
        '<line x1="22" y1="12" x2="80" y2="20"/><line x1="22" y1="29" x2="80" y2="20"/>' +
        '<line x1="80" y1="20" x2="138" y2="11"/><line x1="80" y1="20" x2="138" y2="29"/>' +
        '<line x1="22" y1="12" x2="138" y2="11" stroke-dasharray="3 3" stroke-opacity="0.35"/>' +
        "</g>" +
        '<circle cx="22" cy="12" r="4.5" fill="#060913" stroke="#00ff88" stroke-width="1.6"/>' +
        '<circle cx="22" cy="29" r="4.5" fill="#060913" stroke="' + sec + '" stroke-width="1.6"/>' +
        '<circle cx="80" cy="20" r="6.5" fill="rgba(0,255,136,0.2)" stroke="#00ff88" stroke-width="1.8"/>' +
        '<circle cx="138" cy="11" r="4.5" fill="#060913" stroke="' + sec + '" stroke-width="1.6"/>' +
        '<circle cx="138" cy="29" r="4.5" fill="#060913" stroke="#00ff88" stroke-width="1.6"/>';
    } else if (kind === "radial-gauge") {
      svgInner =
        '<path d="M50 32 A30 30 0 0 1 110 32" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M50 32 A30 30 0 0 1 99 11" fill="none" stroke="#00ff88" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M99 11 A30 30 0 0 1 110 32" fill="none" stroke="' + sec + '" stroke-width="2" stroke-dasharray="3 2" stroke-linecap="round"/>' +
        '<line x1="80" y1="32" x2="97" y2="13" stroke="#00ff88" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="80" cy="32" r="3.5" fill="' + sec + '"/>' +
        '<line x1="12" y1="20" x2="38" y2="20" stroke="' + sec + '" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="2 2"/>' +
        '<line x1="122" y1="20" x2="148" y2="20" stroke="#00ff88" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="2 2"/>';
    } else if (kind === "radar-matrix") {
      svgInner =
        '<polygon points="80,4 102,15 94,35 66,35 58,15" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.1"/>' +
        '<polygon points="80,8 96,17 90,31 70,31 64,17" fill="rgba(0,255,136,0.16)" stroke="#00ff88" stroke-width="1.5"/>' +
        '<line x1="16" y1="20" x2="48" y2="20" stroke="' + sec + '" stroke-width="1.4"/>' +
        '<line x1="112" y1="20" x2="144" y2="20" stroke="#00ff88" stroke-width="1.4"/>' +
        '<circle cx="80" cy="8" r="2.2" fill="#00ff88"/><circle cx="96" cy="17" r="2.2" fill="' + sec + '"/><circle cx="64" cy="17" r="2.2" fill="' + sec + '"/>';
    } else if (kind === "split-ratio") {
      svgInner =
        '<rect x="8" y="13" width="54" height="14" rx="3" fill="rgba(0,255,136,0.22)" stroke="#00ff88" stroke-width="1.3"/>' +
        '<rect x="66" y="13" width="42" height="14" rx="3" fill="' + sec + '" fill-opacity="0.2" stroke="' + sec + '" stroke-width="1.3"/>' +
        '<rect x="112" y="13" width="40" height="14" rx="3" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>' +
        '<line x1="8" y1="33" x2="152" y2="33" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>' +
        '<circle cx="35" cy="20" r="2.3" fill="#00ff88"/><circle cx="87" cy="20" r="2.3" fill="' + sec + '"/>';
    } else if (kind === "shield-grid") {
      svgInner =
        '<rect x="12" y="8" width="24" height="24" rx="4" fill="rgba(0,255,136,0.1)" stroke="#00ff88" stroke-width="1.2"/>' +
        '<rect x="44" y="8" width="24" height="24" rx="4" fill="rgba(255,255,255,0.03)" stroke="' + sec + '" stroke-width="1.2"/>' +
        '<path d="M88 7 L102 12 V21 C102 28 95 33 88 35 C81 33 74 28 74 21 V12 Z" fill="rgba(0,255,136,0.18)" stroke="#00ff88" stroke-width="1.5"/>' +
        '<polyline points="83,21 87,25 94,17" fill="none" stroke="#00ff88" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="112" y1="14" x2="148" y2="14" stroke="' + sec + '" stroke-width="1.6" stroke-linecap="round"/>' +
        '<line x1="112" y1="24" x2="138" y2="24" stroke="rgba(255,255,255,0.3)" stroke-width="1.6" stroke-linecap="round"/>';
    } else {
      svgInner =
        '<path d="M4 26 Q24 10 44 22 T84 16 T124 14 T156 8" fill="none" stroke="#00ff88" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M4 30 Q30 24 58 28 T112 20 T156 18" fill="none" stroke="' +
        sec +
        '" stroke-width="1.2" stroke-dasharray="3 3"/>' +
        '<circle cx="84" cy="16" r="2.5" fill="#00ff88"/><circle cx="156" cy="8" r="2.8" fill="' +
        sec +
        '"/>';
    }
    return (
      '<div class="ae-card-mini-diagram" aria-hidden="true">' +
      '<svg viewBox="0 0 160 40" preserveAspectRatio="xMidYMid meet">' +
      svgInner +
      "</svg>" +
      "</div>"
    );
  }

  function renderCardSideHeader(opts) {
    var o = opts || {};
    var kicker = o.kicker
      ? '<span class="mono ' + accentTextClass(o.accent) + '" style="font-size: 0.74rem; font-weight: 600;">' + esc(o.kicker) + "</span>"
      : "";
    var badge = o.badge
      ? '<span class="mono" style="font-size: 0.74rem; color: var(--text-muted);">' + esc(o.badge) + "</span>"
      : "";
    var topMeta =
      kicker || badge
        ? '<div class="ae-finder-result-head">' + kicker + badge + "</div>"
        : "";
    var titleTag = o.title
      ? '<h3 class="ae-h3">' + esc(o.title) + "</h3>"
      : "";

    return (
      '<div class="ae-card-visual-row">' +
      '<div class="ae-card-visual-side' +
      sideVisualClass(o.accent) +
      '" aria-hidden="true">' +
      renderSvgIcon(o.iconKey || "spark", 20) +
      "</div>" +
      '<div class="ae-card-visual-body">' +
      topMeta +
      titleTag +
      "</div>" +
      "</div>"
    );
  }

  function buildHeroSvg(svgType, accent) {
    var sec = accentHex(accent || "cyan");
    if (svgType === "velocity" || svgType === "duel" || svgType === "rival") {
      return (
        '<svg viewBox="0 0 420 190" role="img" aria-label="Velocity Arena Telemetry Diagram">' +
        '<defs><linearGradient id="aeG1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#00ff88"/><stop offset="100%" stop-color="' +
        sec +
        '"/></linearGradient></defs>' +
        '<rect x="18" y="22" width="384" height="146" rx="12" fill="rgba(6,9,19,0.58)" stroke="rgba(255,255,255,0.09)"/>' +
        '<path d="M40 132 C95 128 128 90 185 84 C242 78 272 52 375 38" fill="none" stroke="url(#aeG1)" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M40 132 C95 128 128 90 185 84 C242 78 272 52 375 38 L375 148 L40 148 Z" fill="rgba(0,255,136,0.09)"/>' +
        '<line x1="40" y1="64" x2="375" y2="64" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>' +
        '<line x1="40" y1="104" x2="375" y2="104" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4"/>' +
        '<circle cx="95" cy="118" r="5.5" fill="#060913" stroke="#00ff88" stroke-width="2.5"/>' +
        '<circle cx="185" cy="84" r="6" fill="#060913" stroke="' +
        sec +
        '" stroke-width="2.5"/>' +
        '<circle cx="275" cy="61" r="6" fill="#060913" stroke="#00ff88" stroke-width="2.5"/>' +
        '<circle cx="375" cy="38" r="7" fill="#00ff88"/>' +
        '<text x="42" y="46" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">Q1 -> Q2 -> Q3 -> OVERTIME</text>' +
        '<text x="275" y="142" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">+30s INCREMENT ENGINE</text>' +
        "</svg>"
      );
    }
    if (svgType === "proof" || svgType === "shadowbot") {
      return (
        '<svg viewBox="0 0 420 190" role="img" aria-label="Proof Verification & Calibration Lattice">' +
        '<rect x="18" y="18" width="384" height="154" rx="12" fill="rgba(6,9,19,0.58)" stroke="rgba(255,255,255,0.09)"/>' +
        '<circle cx="210" cy="95" r="56" fill="none" stroke="rgba(0,255,136,0.35)" stroke-width="1.5" stroke-dasharray="6 4"/>' +
        '<circle cx="210" cy="95" r="36" fill="none" stroke="' +
        sec +
        '" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<polygon points="210,36 266,95 210,154 154,95" fill="rgba(0,255,136,0.08)" stroke="#00ff88" stroke-width="2"/>' +
        '<line x1="62" y1="95" x2="154" y2="95" stroke="' +
        sec +
        '" stroke-width="2"/>' +
        '<line x1="266" y1="95" x2="358" y2="95" stroke="#00ff88" stroke-width="2"/>' +
        '<circle cx="62" cy="95" r="7" fill="#060913" stroke="' +
        sec +
        '" stroke-width="2.5"/>' +
        '<circle cx="210" cy="95" r="9" fill="#00ff88"/>' +
        '<circle cx="358" cy="95" r="7" fill="#060913" stroke="#00ff88" stroke-width="2.5"/>' +
        '<text x="34" y="42" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="10.5">0–7 IMO RUBRIC · SYMPY + INK VERIFY</text>' +
        '<text x="242" y="158" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">QPRT-4 + LAST-6 SYNC</text>' +
        "</svg>"
      );
    }
    if (svgType === "bracket") {
      return (
        '<svg viewBox="0 0 420 190" role="img" aria-label="128 to 4 Progressive Elimination Bracket">' +
        '<rect x="18" y="16" width="384" height="158" rx="12" fill="rgba(6,9,19,0.58)" stroke="rgba(255,255,255,0.09)"/>' +
        '<path d="M40 46 H96 V74 H40 M40 116 H96 V144 H40 M96 60 H164 V130 H96 M164 95 H240" fill="none" stroke="#00ff88" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M380 46 H324 V74 H380 M380 116 H324 V144 H380 M324 60 H256 V130 H324 M256 95 H240" fill="none" stroke="' +
        sec +
        '" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="196" y="72" width="48" height="46" rx="8" fill="rgba(0,255,136,0.16)" stroke="#00ff88" stroke-width="2"/>' +
        '<text x="220" y="99" text-anchor="middle" fill="#00ff88" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">F4</text>' +
        '<text x="42" y="34" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="10">128 -> 64 -> 32 -> 16 -> 8 -> FINAL 4</text>' +
        "</svg>"
      );
    }
    if (svgType === "citadel" || svgType === "governance") {
      return (
        '<svg viewBox="0 0 420 190" role="img" aria-label="Distributed Node Telemetry Graph">' +
        '<rect x="18" y="16" width="384" height="158" rx="12" fill="rgba(6,9,19,0.58)" stroke="rgba(255,255,255,0.09)"/>' +
        '<line x1="90" y1="62" x2="210" y2="96" stroke="#00ff88" stroke-width="1.8"/>' +
        '<line x1="90" y1="132" x2="210" y2="96" stroke="' +
        sec +
        '" stroke-width="1.8"/>' +
        '<line x1="330" y1="62" x2="210" y2="96" stroke="' +
        sec +
        '" stroke-width="1.8"/>' +
        '<line x1="330" y1="132" x2="210" y2="96" stroke="#00ff88" stroke-width="1.8"/>' +
        '<line x1="90" y1="62" x2="330" y2="62" stroke="rgba(255,255,255,0.16)" stroke-dasharray="4 4"/>' +
        '<line x1="90" y1="132" x2="330" y2="132" stroke="rgba(255,255,255,0.16)" stroke-dasharray="4 4"/>' +
        '<circle cx="90" cy="62" r="10" fill="#060913" stroke="#00ff88" stroke-width="2.2"/>' +
        '<circle cx="90" cy="132" r="10" fill="#060913" stroke="' +
        sec +
        '" stroke-width="2.2"/>' +
        '<circle cx="330" cy="62" r="10" fill="#060913" stroke="' +
        sec +
        '" stroke-width="2.2"/>' +
        '<circle cx="330" cy="132" r="10" fill="#060913" stroke="#00ff88" stroke-width="2.2"/>' +
        '<circle cx="210" cy="96" r="16" fill="rgba(0,255,136,0.2)" stroke="#00ff88" stroke-width="2.5"/>' +
        '<circle cx="210" cy="96" r="6" fill="#00ff88"/>' +
        '<text x="36" y="38" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="10.5">20-ELO NETWORK · MERIT GOVERNANCE</text>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 420 190" role="img" aria-label="Arithmo-Edge Arena Schematic">' +
      '<rect x="18" y="16" width="384" height="158" rx="12" fill="rgba(6,9,19,0.58)" stroke="rgba(255,255,255,0.09)"/>' +
      '<rect x="42" y="48" width="94" height="92" rx="10" fill="rgba(0,255,136,0.08)" stroke="#00ff88" stroke-width="1.6"/>' +
      '<rect x="162" y="36" width="96" height="116" rx="10" fill="rgba(255,255,255,0.03)" stroke="' +
      sec +
      '" stroke-width="1.8"/>' +
      '<rect x="284" y="48" width="94" height="92" rx="10" fill="rgba(0,255,136,0.08)" stroke="#00ff88" stroke-width="1.6"/>' +
      '<line x1="136" y1="94" x2="162" y2="94" stroke="#00ff88" stroke-width="2"/>' +
      '<line x1="258" y1="94" x2="284" y2="94" stroke="' +
      sec +
      '" stroke-width="2"/>' +
      '<circle cx="210" cy="94" r="18" fill="rgba(0,255,136,0.16)" stroke="#00ff88" stroke-width="2"/>' +
      '<polyline points="202,94 208,100 219,88" fill="none" stroke="#00ff88" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="56" y="98" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">ARENA</text>' +
      '<text x="304" y="98" fill="#cbd5e1" font-family="JetBrains Mono, monospace" font-size="11">FORGE</text>' +
      '<text x="42" y="32" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="10">ARITHMO-EDGE ARCHITECTURE · LIVE SPEC</text>' +
      "</svg>"
    );
  }

  function renderHeroVisual(config) {
    var c = config || {};
    var media = resolveMediaEntry(c.imageKey || "home.hero");
    var src = media.url;
    var theme = media.theme || "abstract-3d";
    var alt = c.alt || media.alt || "Arithmo-Edge abstract mathematical visualization";
    var statsHtml = (c.stats || [])
      .slice(0, 3)
      .map(function (st) {
        return (
          '<div class="ae-hero-hud-stat">' +
          '<span class="ae-hero-hud-stat-label">' +
          esc(st.label) +
          "</span>" +
          '<span class="ae-hero-hud-stat-val ' +
          accentTextClass(st.accent || "green") +
          '">' +
          esc(st.value) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    var centerSvg = c.customSvg ? c.customSvg : buildHeroSvg(c.svgType || "matrix", c.accent);

    return (
      '<aside class="ae-hero-visual" aria-label="' +
      esc(c.ariaLabel || "Arena Architecture Preview") +
      '">' +
      '<div class="ae-hero-visual-bg" data-media-theme="' +
      esc(theme) +
      '">' +
      '<div class="ae-media-fallback" aria-hidden="true">' +
      buildFallbackSvg(theme, c.accent || "green") +
      "</div>" +
      '<img class="ae-hero-visual-img" src="' +
      esc(src) +
      '" alt="' +
      esc(alt) +
      '" decoding="async" referrerpolicy="no-referrer" onerror="window.AE_RENDER&&window.AE_RENDER.handleImgError(this)" />' +
      '<div class="ae-hero-visual-scrim" aria-hidden="true"></div>' +
      '<div class="ae-hero-visual-hud">' +
      '<div class="ae-hero-hud-top">' +
      '<span class="ae-live-indicator"><span class="ae-live-dot" aria-hidden="true"></span><span>' +
      esc(c.liveLabel || "SPEC ACTIVE") +
      "</span></span>" +
      '<span class="ae-hero-hud-tag">' +
      esc(c.tag || "OLYMPIAD EDGE") +
      "</span>" +
      "</div>" +
      '<div class="ae-hero-hud-svg">' +
      centerSvg +
      "</div>" +
      '<div class="ae-hero-hud-bottom">' +
      statsHtml +
      "</div>" +
      "</div>" +
      "</div>" +
      "</aside>"
    );
  }

  function renderHeroSpecPanel(config) {
    var c = config || {};
    var cells = (c.rows || [])
      .map(function (r) {
        var valCls = r.accent ? "ae-blueprint-val " + accentTextClass(r.accent) : "ae-blueprint-val";
        return (
          '<div class="ae-hero-spec-cell">' +
          '<span class="ae-blueprint-label">' +
          esc(r.label) +
          "</span>" +
          '<span class="' +
          valCls +
          '">' +
          esc(r.value) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="ae-panel ae-hero-specs-panel" aria-label="' +
      esc(c.ariaLabel || c.title || "Rulebook Specifications") +
      '">' +
      '<div class="ae-hero-specs-head">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 6px;">' +
      esc(c.kicker || "System Parameters") +
      "</div>" +
      '<h2 class="ae-h3">' +
      esc(c.title || "Architecture Specifications") +
      "</h2>" +
      "</div>" +
      (c.badge
        ? '<span class="ae-card-banner-badge">' + esc(c.badge) + "</span>"
        : "") +
      "</div>" +
      '<div class="ae-hero-specs-grid">' +
      cells +
      "</div>" +
      "</div>"
    );
  }

  function renderMetaLine(parts) {
    return (
      '<div class="ae-meta-line">' +
      parts
        .map(function (part) {
          return "<span>" + esc(part) + "</span>";
        })
        .join('<span class="ae-meta-sep" aria-hidden="true">·</span>') +
      "</div>"
    );
  }

  function renderContestCard(contest) {
    var media = getContestMediaInfo(contest);
    var highlightsHtml = contest.highlights
      .map(function (item) {
        return "<li>" + esc(item) + "</li>";
      })
      .join("");

    var bannerHtml = renderCardBanner({
      imageKey: media.imageKey,
      iconKey: media.iconKey,
      badge: "Format " + contest.index,
      tag: contest.cadenceShort,
      alt: contest.navLabel + " arena visual",
      compact: false
    });

    return (
      '<article class="ae-contest-card' +
      accentCardClass(contest.accent) +
      '">' +
      '<div class="ae-card-top">' +
      bannerHtml +
      renderMetaLine([contest.categoryLabel, contest.cadenceShort]) +
      '<h3 class="ae-h3">' +
      '<a href="' +
      esc(contest.href) +
      '">' +
      esc(contest.navLabel) +
      "</a>" +
      "</h3>" +
      '<p class="ae-prose">' +
      esc(contest.summary) +
      "</p>" +
      '<ul style="margin: 4px 0 0; padding-left: 18px; color: var(--text-muted); font-size: 0.84rem; display: flex; flex-direction: column; gap: 5px;">' +
      highlightsHtml +
      "</ul>" +
      "</div>" +
      '<div class="ae-card-bottom">' +
      '<div class="ae-card-spec-row">' +
      '<div class="ae-spec-item">' +
      '<span class="ae-spec-key">Schedule / Access</span>' +
      '<span class="ae-spec-val">' +
      esc(contest.cadence) +
      "</span>" +
      "</div>" +
      '<div class="ae-spec-item">' +
      '<span class="ae-spec-key">ELO Scope</span>' +
      '<span class="ae-spec-val">' +
      esc(contest.eloScope) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<a class="ae-card-footer ae-btn--tactile ae-btn--tactile-block" href="' +
      esc(contest.href) +
      '">' +
      "<span>Read " +
      esc(contest.title) +
      " Rulebook</span>" +
      '<span class="ae-btn-arrow" aria-hidden="true">&rarr;</span>' +
      "</a>" +
      "</div>" +
      "</article>"
    );
  }

  function renderScheduleRows(scheduleItems) {
    return scheduleItems
      .map(function (row) {
        var linksHtml = row.relatedLinks
          .map(function (lnk) {
            return (
              '<a class="ae-inline-link" href="' +
              esc(lnk.href) +
              '">' +
              esc(lnk.label) +
              "</a>"
            );
          })
          .join("");

        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          esc(row.window) +
          "</td>" +
          '<td class="mono ' +
          accentTextClass(row.accent) +
          '" style="white-space: nowrap;">' +
          esc(row.slotCode) +
          "</td>" +
          '<td style="font-weight: 600; color: var(--text-primary);">' +
          esc(row.eventType) +
          "</td>" +
          "<td>" +
          "<div>" +
          esc(row.description) +
          "</div>" +
          '<div class="ae-schedule-links">' +
          linksHtml +
          "</div>" +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  var prevCounters = {};

  function statusBadge(label, variant) {
    var cls = "ae-status-pill";
    var icon = "●";
    if (variant === "rated") {
      cls += " ae-status-pill--rated";
      icon = "✓";
    } else if (variant === "unrated") {
      cls += " ae-status-pill--unrated";
      icon = "○";
    } else if (variant === "locked") {
      cls += " ae-status-pill--locked";
      icon = "⊘";
    } else if (variant === "strike") {
      cls += " ae-status-pill--strike";
      icon = "▲";
    } else if (variant === "eligible") {
      cls += " ae-status-pill--eligible";
      icon = "✦";
    }
    return (
      '<span class="' +
      cls +
      '"><span class="ae-status-icon" aria-hidden="true">' +
      icon +
      "</span><span>" +
      esc(label) +
      "</span></span>"
    );
  }

  function formatCounterValue(val, decimals, prefix, suffix) {
    var numStr = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
    return (prefix || "") + numStr + (suffix || "");
  }

  function animateNumbers(container) {
    if (!container) return;
    var els = container.querySelectorAll("[data-count-key][data-count-to]");
    if (!els.length) return;

    var reduced =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

    for (var i = 0; i < els.length; i++) {
      (function (el) {
        var key = el.getAttribute("data-count-key");
        var target = parseFloat(el.getAttribute("data-count-to"));
        if (isNaN(target)) return;
        var decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10) || 0;
        var prefix = el.getAttribute("data-count-prefix") || "";
        var suffix = el.getAttribute("data-count-suffix") || "";
        var from = prevCounters.hasOwnProperty(key) ? prevCounters[key] : target;
        prevCounters[key] = target;

        if (reduced || Math.abs(target - from) < 0.001) {
          el.textContent = formatCounterValue(target, decimals, prefix, suffix);
          return;
        }

        var startTime = null;
        var duration = 260;
        function tick(ts) {
          if (!startTime) startTime = ts;
          var t = Math.min(1, (ts - startTime) / duration);
          var eased = 1 - Math.pow(1 - t, 3);
          var cur = from + (target - from) * eased;
          el.textContent = formatCounterValue(cur, decimals, prefix, suffix);
          if (t < 1) {
            global.requestAnimationFrame(tick);
          } else {
            el.textContent = formatCounterValue(target, decimals, prefix, suffix);
          }
        }
        global.requestAnimationFrame(tick);
      })(els[i]);
    }
  }

  function renderFinderMatchCard(contest) {
    var media = getContestMediaInfo(contest);
    var modeBadge =
      contest.teamMode === "team"
        ? statusBadge("Team / Academy", "eligible")
        : contest.cadenceGroup === "on-demand"
        ? statusBadge("On-Demand 24/7", "rated")
        : statusBadge("Scheduled Track", "unrated");

    return (
      '<article class="ae-finder-result-card">' +
      '<div class="ae-card-visual-row">' +
      '<div class="ae-card-visual-side' +
      sideVisualClass(contest.accent) +
      '" aria-hidden="true">' +
      renderSvgIcon(media.iconKey, 20) +
      "</div>" +
      '<div class="ae-card-visual-body">' +
      '<div class="ae-finder-result-head">' +
      '<h4 class="ae-h3" style="font-size: 1rem;">' +
      '<a href="' +
      esc(contest.href) +
      '">' +
      esc(contest.navLabel) +
      "</a>" +
      "</h4>" +
      modeBadge +
      "</div>" +
      renderMetaLine([contest.categoryLabel, contest.opponent, contest.eloScope]) +
      "</div>" +
      "</div>" +
      '<p class="ae-prose" style="font-size: 0.875rem;">' +
      esc(contest.summary) +
      "</p>" +
      '<div style="display: flex; justify-content: flex-end; margin-top: 4px;">' +
      '<a class="ae-btn--tactile" href="' +
      esc(contest.href) +
      '">' +
      "<span>Open " +
      esc(contest.title) +
      " Spec</span>" +
      '<span class="ae-btn-arrow" aria-hidden="true">&rarr;</span>' +
      "</a>" +
      "</div>" +
      "</article>"
    );
  }

  function renderSelect(id, attrName, options, currentVal, ariaLabel) {
    var optionTags = options
      .map(function (opt) {
        var selected = String(currentVal) === String(opt.value) ? " selected" : "";
        return (
          '<option value="' +
          esc(opt.value) +
          '"' +
          selected +
          ">" +
          esc(opt.label) +
          "</option>"
        );
      })
      .join("");

    return (
      '<div class="ae-select-wrap">' +
      '<select class="ae-select"' +
      (id ? ' id="' + esc(id) + '"' : "") +
      (attrName ? " " + attrName : "") +
      (ariaLabel ? ' aria-label="' + esc(ariaLabel) + '"' : "") +
      ">" +
      optionTags +
      "</select>" +
      '<span class="ae-select-arrow" aria-hidden="true">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
      "</span>" +
      "</div>"
    );
  }

  function renderTimelineSection(opts) {
    var o = opts || {};
    var stepsHtml = (o.steps || [])
      .map(function (st, idx) {
        var stepNum = st.step || "0" + (idx + 1);
        return (
          '<article class="ae-timeline-item">' +
          '<span class="ae-timeline-node" aria-hidden="true">' +
          esc(stepNum) +
          "</span>" +
          renderCardSideHeader({
            iconKey: st.iconKey || "timeline",
            kicker: st.phase || "Stage " + stepNum,
            badge: st.badge || "",
            title: st.title,
            accent: st.accent || "green"
          }) +
          '<p class="ae-prose" style="margin-top: 10px; font-size: 0.9rem;">' +
          esc(st.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="' +
      esc(o.id || "workflow") +
      '">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">' +
      esc(o.kicker || "Operational Workflow") +
      "</div>" +
      '<h2 class="ae-h2">' +
      esc(o.heading || "Step-by-Step Lifecycle") +
      "</h2>" +
      (o.intro ? '<p class="ae-prose">' + esc(o.intro) + "</p>" : "") +
      "</div>" +
      '<div class="ae-timeline">' +
      stepsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderDeepDiveSection(opts) {
    var o = opts || {};
    var cardsHtml = (o.cards || [])
      .map(function (c, idx) {
        var mediaHtml = c.imageKey
          ? renderCardBanner({
              imageKey: c.imageKey,
              iconKey: c.iconKey || "strategy",
              badge: c.kicker || "Rulebook Highlight",
              tag: c.tag || "",
              alt: (c.title || "Strategy") + " visual banner",
              compact: true
            })
          : renderCardSideHeader({
              iconKey: c.iconKey || "strategy",
              kicker: c.kicker || "Mechanic " + (idx + 1),
              badge: c.tag || "",
              title: c.title,
              accent: c.accent || "cyan"
            });

        var titleAfterBanner = c.imageKey
          ? '<h3 class="ae-h3">' + esc(c.title) + "</h3>"
          : "";

        var bulletsHtml =
          c.bullets && c.bullets.length
            ? '<ul style="margin: 4px 0 0; padding-left: 18px; color: var(--text-muted); font-size: 0.85rem; display: flex; flex-direction: column; gap: 5px;">' +
              c.bullets
                .map(function (b) {
                  return "<li>" + esc(b) + "</li>";
                })
                .join("") +
              "</ul>"
            : "";

        return (
          '<article class="ae-elo-card">' +
          mediaHtml +
          titleAfterBanner +
          '<p class="ae-prose" style="font-size: 0.89rem;">' +
          esc(c.detail) +
          "</p>" +
          bulletsHtml +
          renderCardMiniDiagram(c.diagram || "pipeline-steps", c.accent || "cyan") +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="' +
      esc(o.id || "deep-dive") +
      '">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">' +
      esc(o.kicker || "Key Mechanics & Strategy") +
      "</div>" +
      '<h2 class="ae-h2">' +
      esc(o.heading || "Strategic Deep-Dive & Mechanics") +
      "</h2>" +
      (o.intro ? '<p class="ae-prose">' + esc(o.intro) + "</p>" : "") +
      "</div>" +
      '<div class="ae-elo-grid">' +
      cardsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderFaqSection(opts) {
    var o = opts || {};
    var itemsHtml = (o.items || [])
      .map(function (item, idx) {
        var openByDefault = idx === 0;
        var panelId = (o.id || "faq") + "-panel-" + idx;
        return (
          '<article class="ae-faq-item' +
          (openByDefault ? " is-open" : "") +
          '">' +
          '<button type="button" class="ae-faq-trigger" aria-expanded="' +
          (openByDefault ? "true" : "false") +
          '" aria-controls="' +
          esc(panelId) +
          '">' +
          '<span class="ae-faq-q-wrap">' +
          '<span class="ae-faq-tag">' +
          esc(item.tag || "Edge Case") +
          "</span>" +
          "<span>" +
          esc(item.question) +
          "</span>" +
          "</span>" +
          '<span class="ae-faq-chevron" aria-hidden="true">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
          "</span>" +
          "</button>" +
          '<div class="ae-faq-panel" id="' +
          esc(panelId) +
          '">' +
          '<div class="ae-faq-panel-inner">' +
          "<p>" +
          esc(item.answer) +
          "</p>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="' +
      esc(o.id || "edge-cases-faq") +
      '">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">' +
      esc(o.kicker || "Edge Cases & Rulebook FAQ") +
      "</div>" +
      '<h2 class="ae-h2">' +
      esc(o.heading || "Live Edge-Cases & Protocol Clarifications") +
      "</h2>" +
      (o.intro ? '<p class="ae-prose">' + esc(o.intro) + "</p>" : "") +
      "</div>" +
      '<div class="ae-faq-list">' +
      itemsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  global.AE_RENDER = {
    esc: esc,
    resolveAsset: resolveAsset,
    handleImgError: handleImgError,
    accentTextClass: accentTextClass,
    renderSvgIcon: renderSvgIcon,
    renderCardBanner: renderCardBanner,
    renderCardMiniDiagram: renderCardMiniDiagram,
    renderCardSideHeader: renderCardSideHeader,
    renderHeroVisual: renderHeroVisual,
    renderHeroSpecPanel: renderHeroSpecPanel,
    renderMetaLine: renderMetaLine,
    renderContestCard: renderContestCard,
    renderScheduleRows: renderScheduleRows,
    renderFinderMatchCard: renderFinderMatchCard,
    renderTimelineSection: renderTimelineSection,
    renderDeepDiveSection: renderDeepDiveSection,
    renderFaqSection: renderFaqSection,
    renderSelect: renderSelect,
    statusBadge: statusBadge,
    animateNumbers: animateNumbers
  };
})(window, document);
