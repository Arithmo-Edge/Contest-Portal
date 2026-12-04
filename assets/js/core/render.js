/**
 * Arithmo-Edge: Modular DOM Render Helpers
 * Zero-framework, XSS-safe component rendering utilities
 */
(function (global) {
  "use strict";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function accentTextClass(accent) {
    if (accent === "violet") return "ae-accent-violet";
    if (accent === "amber") return "ae-accent-amber";
    return "ae-accent-cyan";
  }

  function accentCardClass(accent) {
    if (accent === "violet") return " ae-contest-card--violet";
    if (accent === "amber") return " ae-contest-card--amber";
    return "";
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
    var highlightsHtml = contest.highlights
      .map(function (item) {
        return "<li>" + esc(item) + "</li>";
      })
      .join("");

    return (
      '<article class="ae-contest-card' +
      accentCardClass(contest.accent) +
      '">' +
      '<div class="ae-card-top">' +
      renderMetaLine(["Format " + contest.index, contest.categoryLabel, contest.cadenceShort]) +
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
      "<div>" +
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
      '<a class="ae-card-footer" href="' +
      esc(contest.href) +
      '" style="margin-top: 14px;">' +
      "<span>Read " +
      esc(contest.title) +
      " Rulebook</span>" +
      '<span aria-hidden="true">&rarr;</span>' +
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
    var modeBadge =
      contest.teamMode === "team"
        ? statusBadge("Team / Academy", "eligible")
        : contest.cadenceGroup === "on-demand"
        ? statusBadge("On-Demand 24/7", "rated")
        : statusBadge("Scheduled Track", "unrated");

    return (
      '<article class="ae-finder-result-card">' +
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
      '<p class="ae-prose" style="font-size: 0.875rem;">' +
      esc(contest.summary) +
      "</p>" +
      '<div style="display: flex; justify-content: flex-end;">' +
      '<a class="ae-inline-link" href="' +
      esc(contest.href) +
      '">Open ' +
      esc(contest.title) +
      " Spec &rarr;</a>" +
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

  global.AE_RENDER = {
    esc: esc,
    accentTextClass: accentTextClass,
    renderMetaLine: renderMetaLine,
    renderContestCard: renderContestCard,
    renderScheduleRows: renderScheduleRows,
    renderFinderMatchCard: renderFinderMatchCard,
    renderSelect: renderSelect,
    statusBadge: statusBadge,
    animateNumbers: animateNumbers
  };
})(window);
