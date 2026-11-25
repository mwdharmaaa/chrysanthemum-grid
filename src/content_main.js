/**
 * Chrysanthemum Gold Grid - Content Main Entry Point
 */

(function () {
  let currentSettings = { ...DEFAULT_SETTINGS };

  function loadSettings(callback) {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(DEFAULT_SETTINGS, (stored) => {
        currentSettings = { ...DEFAULT_SETTINGS, ...stored };
        callback(currentSettings);
      });
    } else {
      // Offline harness or local testing: support URL parameter ?theme=... or window.__CGG_SETTINGS__
      try {
        const urlParams = (typeof window !== "undefined" && window.location) ? new URLSearchParams(window.location.search) : null;
        const themeParam = urlParams ? urlParams.get("theme") : null;
        if (themeParam && typeof PALETTES !== "undefined" && PALETTES[themeParam]) {
          currentSettings.activePalette = themeParam;
        }
        const wingsParam = urlParams ? urlParams.get("wings") : null;
        if (wingsParam === "false") {
          currentSettings.enableWingedTooltip = false;
        } else if (wingsParam === "true") {
          currentSettings.enableWingedTooltip = true;
        }
        if (typeof window !== "undefined" && window.__CGG_SETTINGS__) {
          currentSettings = { ...currentSettings, ...window.__CGG_SETTINGS__ };
        }
      } catch (e) {
        // Fallback to default
      }
      callback(currentSettings);
    }
  }

  function applyActiveTheme() {
    GoldStyler.applyPaletteTokens(currentSettings);
    GoldStyler.styleTypography(currentSettings);
    GoldStyler.styleSparklines(currentSettings);
    GoldStyler.styleBorders(currentSettings);
    GoldStyler.styleButtons(currentSettings);
    GoldStyler.styleNavigation(currentSettings);
    if (typeof GoldStyler.styleAvatar === "function") {
      GoldStyler.styleAvatar(currentSettings);
    }
    if (typeof GoldStyler.styleActivityTimeline === "function") {
      GoldStyler.styleActivityTimeline(currentSettings);
    }
    if (typeof WingedTooltip !== "undefined") {
      WingedTooltip.init(currentSettings);
    }
    const container = CalendarObserver.findCalendarContainer();
    if (container) {
      GoldStyler.styleContainer(container, currentSettings);
      if (typeof WingedTooltip !== "undefined") {
        WingedTooltip.bindDays(container);
      }
    }
  }

  function bootstrap() {
    loadSettings(() => {
      applyActiveTheme();

      CalendarObserver.init((container) => {
        applyActiveTheme();
      });
    });

    // Reactive update when settings change in popup
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === "local") {
          for (const key of Object.keys(changes)) {
            currentSettings[key] = changes[key].newValue;
          }
          applyActiveTheme();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();